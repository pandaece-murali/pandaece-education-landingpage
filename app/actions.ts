
"use server";

type SubmitResult = {
  success: boolean;
  error?: string;
};

function readField(
  formData: FormData,
  name: string,
  maxLength: number
): string {
  const value = formData.get(name);

  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

export async function submitToGHL(
  formData: FormData
): Promise<SubmitResult> {

  // Read form fields
  const instituteName = readField(formData, "Institute Name", 160);
  const fullName = readField(formData, "Your Name", 160);
  const email = readField(formData, "Email", 254).toLowerCase();
  const designation = readField(formData, "Designation", 100);

  const phoneDigits = readField(
    formData,
    "Phone / WhatsApp",
    40
  ).replace(/\D/g, "");

  const city = readField(formData, "City", 100);
  const instituteType = readField(formData, "Institute Type", 80);

  const monthlyMarketingBudget = readField(
    formData,
    "Monthly Ad Budget",
    80
  );

  // Validate required fields
  if (
    !instituteName ||
    !fullName ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !designation ||
    phoneDigits.length !== 10 ||
    !city ||
    !instituteType
  ) {
    return {
      success: false,
      error:
        "Please complete all required fields with a valid email and 10-digit phone number.",
    };
  }

  // GHL credentials
  const apiKey = process.env.GHL_API_KEY;
  const locationId = process.env.GHL_LOCATION_ID;

  if (!apiKey || !locationId) {
    console.error("GHL environment variables are missing.");

    return {
      success: false,
      error:
        "The lead form is not configured. Please contact us on WhatsApp.",
    };
  }

  // Split full name
  const nameParts = fullName.split(/\s+/);
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  // GHL Custom Fields
  const customFields = [
    {
      key: "primary_business_goal",
      fieldValue: instituteType,
    },
    {
      key: "job_position",
      fieldValue: designation,
    },
    ...(monthlyMarketingBudget
      ? [
          {
            // GHL API customFields.key expects the fieldKey without the
            // `contact.` merge-field prefix.
            key: "monthly_marketing_budget",
            fieldValue: monthlyMarketingBudget,
          },
        ]
      : []),
  ];

  try {
    const response = await fetch(
      "https://services.leadconnectorhq.com/contacts/upsert",
      {
        method: "POST",

        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Version: "v3",
        },

        body: JSON.stringify({
          locationId,

          firstName,
          lastName,
          name: fullName,

          email,
          phone: `+91${phoneDigits}`,
          country: "IN",

          companyName: instituteName,
          city,

          source:
            "PANDAeCe Website - Admission Growth Audit",

          customFields,
        }),

        signal: AbortSignal.timeout(12000),
      }
    );

    // Handle API errors
    if (!response.ok) {
      const errorDetails = await response.text();

      console.error("GHL API Error:", {
        status: response.status,
        details: errorDetails,
      });

      if (response.status === 401) {
        return {
          success: false,
          error:
            "GHL authentication failed. Please contact us.",
        };
      }

      if (response.status === 403) {
        return {
          success: false,
          error:
            "GHL contact write permission is missing.",
        };
      }

      if (response.status === 422) {
        return {
          success: false,
          error:
            "GHL rejected some form information. Please check the custom fields.",
        };
      }

      return {
        success: false,
        error:
          "GHL could not save your details. Please try again.",
      };
    }

    const upsertResult = (await response.json()) as {
      contact?: { id?: string };
    };
    const contactId = upsertResult.contact?.id;

    if (!contactId) {
      console.error("GHL upsert succeeded without returning a contact ID.");
      return {
        success: false,
        error: "GHL saved the contact but could not apply the lead tag.",
      };
    }

    const tagResponse = await fetch(
      `https://services.leadconnectorhq.com/contacts/${encodeURIComponent(contactId)}/tags`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Version: "v3",
        },
        body: JSON.stringify({
          tags: ["Source-EduGrowth-LandingPage","Service-Performance-Marketing","edtech"],
        }),
        signal: AbortSignal.timeout(12000),
      }
    );

    if (!tagResponse.ok) {
      const errorDetails = await tagResponse.text();
      console.error("GHL tag API Error:", {
        status: tagResponse.status,
        details: errorDetails,
      });
      return {
        success: false,
        error: "GHL saved the contact but could not apply the lead tag.",
      };
    }

    // Success
    return {
      success: true,
    };

  } catch (error) {
    console.error("GHL connection error:", error);

    return {
      success: false,
      error:
        "Unable to reach GHL right now. Please try again or contact us on WhatsApp.",
    };
  }
}
