
import { useState } from "react";
import { supabase } from "./supabase";

/* -------------------------------------------------------
   KUJIF 2026 — Kathmandu University institutional design
------------------------------------------------------- */

const navigation = [
  { label: "About the Fair", href: "#about" },
  { label: "Opportunities", href: "#opportunities" },
  { label: "Why Participate", href: "#benefits" },
  { label: "Process", href: "#process" },
];

const opportunities = [
  {
    number: "01",
    title: "Full-time Employment",
    description: "Recruit graduates and emerging professionals for permanent roles.",
  },
  {
    number: "02",
    title: "Internships",
    description: "Identify promising students for practical industry experience.",
  },
  {
    number: "03",
    title: "Graduate Trainee Positions",
    description: "Connect with graduates for structured early-career opportunities.",
  },
  {
    number: "04",
    title: "Part-time Employment",
    description: "Find students for flexible and part-time professional roles.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Access emerging talent",
    description:
      "Connect directly with talented students and graduates from Kathmandu University's academic programs.",
  },
  {
    number: "02",
    title: "Recruit across disciplines",
    description:
      "Discover candidates for full-time positions, internships, graduate trainee programs and other opportunities.",
  },
  {
    number: "03",
    title: "Meet candidates in person",
    description:
      "Interact with prospective employees, review their profiles and conduct interviews on campus.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Complete company registration",
    description:
      "Submit your organization details and participation requirements through the registration form.",
  },
  {
    number: "02",
    title: "Submit company profile and job descriptions",
    description:
      "Provide your company profile, open positions, vacancies, qualifications and recruitment requirements.",
  },
  {
    number: "03",
    title: "Receive confirmation and booth allocation",
    description:
      "The KUJIF team will communicate your registration status and booth allocation.",
  },
  {
    number: "04",
    title: "Review CVs and submit your shortlist",
    description:
      "Review the student CVs circulated by the Placement Cell and submit the candidates you wish to interview.",
  },
  {
    number: "05",
    title: "Attend KUJIF and conduct interviews",
    description:
      "Meet prospective candidates, interact with students and graduates, and conduct interviews at Kathmandu University.",
  },
];

const schools = [
  "School of Engineering",
  "School of Science",
  "School of Law",
  "School of Medical Sciences",
  "Other",
];

const recruitmentOptions = [
  "Full-time employment",
  "Part-time employment",
  "Internships",
  "Graduate trainee positions",
];

const employmentTypes = [
  "On-site",
  "Hybrid",
  "Remote",
  "Multiple arrangements",
  "Not applicable",
];

const attendanceOptions = ["Yes", "No", "Not yet confirmed"];

const initialForm = {
  email: "",
  companyName: "",
  website: "",
  logoUrl: "",
  industry: "",
  profile: "",
  address: "",
  companySize: "",
  representativeName: "",
  designation: "",
  contactEmail: "",
  phone: "",
  alternativePhone: "",
  opportunities: [],
  jobTitles: "",
  schools: [],
  qualifications: "",
  internshipDetails: "",
  workLocation: "",
  employmentType: "",
  additionalRecruitmentInfo: "",
  attendingFair: "",
  numberAttending: "",
  attendingStaff: "",
  boothRequirements: "",
  transportation: "",
  pickupPoint: "",
  declaration: false,
};

/* -------------------------------------------------------
   Reusable components
------------------------------------------------------- */

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#075CB8]">
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl font-semibold leading-tight text-[#193653] md:text-[40px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#586A7E]">
          {description}
        </p>
      )}
    </div>
  );
}

function Field({ label, required, hint, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#263E58]">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {children}
      {hint && (
        <p className="mt-2 text-xs leading-5 text-[#718096]">{hint}</p>
      )}
    </div>
  );
}

const inputClass =
  "w-full rounded-sm border border-[#CDD5DF] bg-white px-4 py-3 text-sm text-[#263E58] outline-none transition placeholder:text-[#9AA6B2] focus:border-[#1769C2] focus:ring-2 focus:ring-[#1769C2]/10";

function TextInput({
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
}) {
  return (
    <input
      className={inputClass}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
}

function TextArea({
  name,
  value,
  onChange,
  rows = 4,
  placeholder = "",
}) {
  return (
    <textarea
      className={`${inputClass} resize-y`}
      name={name}
      value={value}
      onChange={onChange}
      rows={rows}
      placeholder={placeholder}
    />
  );
}

function ChoiceGroup({ options, values, onChange, name }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => (
        <label
          key={option}
          className="flex cursor-pointer items-start gap-3 border border-[#DCE2E9] bg-white p-4 text-sm text-[#40536A] transition hover:border-[#1769C2]"
        >
          <input
            type="checkbox"
            name={name}
            value={option}
            checked={values.includes(option)}
            onChange={() => onChange(option)}
            className="mt-0.5 h-4 w-4 accent-[#1769C2]"
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

function RadioGroup({ options, value, onChange, name }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => (
        <label
          key={option}
          className="flex cursor-pointer items-center gap-3 border border-[#DCE2E9] bg-white p-4 text-sm text-[#40536A] transition hover:border-[#1769C2]"
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            className="h-4 w-4 accent-[#1769C2]"
          />
          {option}
        </label>
      ))}
    </div>
  );
}

function FormSection({ number, title, description, children }) {
  return (
    <section className="border-b border-[#E1E6EC] px-6 py-9 last:border-b-0 md:px-10 md:py-10">
      <div className="mb-7 flex items-start gap-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C9D7E6] bg-[#F1F5F9] text-xs font-bold text-[#1769C2]">
          {number}
        </div>
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#193653]">
            {title}
          </h3>
          {description && (
            <p className="mt-2 text-sm leading-6 text-[#718096]">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="grid gap-6">{children}</div>
    </section>
  );
}

/* -------------------------------------------------------
   Company registration form — Supabase integration kept
------------------------------------------------------- */

function CompanyRegistrationForm() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  function updateField(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function toggleArrayValue(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: previous[field].includes(value)
        ? previous[field].filter((item) => item !== value)
        : [...previous[field], value],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setStatus({ type: "", message: "" });

    const requiredFields = [
      ["Email", form.email],
      ["Company Name", form.companyName],
      ["Industry / Sector", form.industry],
      ["Brief Company Profile", form.profile],
      ["Company Address", form.address],
      ["Representative Name", form.representativeName],
      ["Representative Designation", form.designation],
      ["Company Contact Email", form.contactEmail],
      ["Phone Number", form.phone],
      ["Job Titles and Number of Vacancies", form.jobTitles],
      ["Required Qualifications, Skills, and Experience", form.qualifications],
      ["Physical fair attendance", form.attendingFair],
      ["Transportation assistance", form.transportation],
    ];

    const missingField = requiredFields.find(
      ([, value]) => !String(value || "").trim()
    );

    if (missingField) {
      setStatus({
        type: "error",
        message: `Please complete the required field: ${missingField[0]}.`,
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid company contact email address.",
      });
      return;
    }

    if (form.opportunities.length === 0) {
      setStatus({
        type: "error",
        message: "Please select at least one recruitment opportunity.",
      });
      return;
    }

    if (form.schools.length === 0) {
      setStatus({
        type: "error",
        message: "Please select at least one relevant school or discipline.",
      });
      return;
    }

    if (!form.declaration) {
      setStatus({
        type: "error",
        message: "Please accept the declaration before submitting.",
      });
      return;
    }

    setSubmitting(true);

    try {
      const registrationData = {
        email: form.email.trim(),
        company_name: form.companyName.trim(),
        website: form.website.trim() || null,
        logo_url: form.logoUrl.trim() || null,
        industry: form.industry.trim(),
        profile: form.profile.trim(),
        address: form.address.trim(),
        company_size: form.companySize.trim() || null,

        representative_name: form.representativeName.trim(),
        designation: form.designation.trim(),
        contact_email: form.contactEmail.trim(),
        phone: form.phone.trim(),
        alternative_phone: form.alternativePhone.trim() || null,

        opportunities: form.opportunities.join(", "),
        job_titles: form.jobTitles.trim(),
        schools: form.schools.join(", "),
        qualifications: form.qualifications.trim(),
        internship_details: form.internshipDetails.trim() || null,
        work_location: form.workLocation.trim() || null,
        employment_type: form.employmentType || null,
        additional_recruitment_info:
          form.additionalRecruitmentInfo.trim() || null,

        attending_fair: form.attendingFair,
        number_attending: form.numberAttending.trim() || null,
        attending_staff: form.attendingStaff.trim() || null,
        booth_requirements: form.boothRequirements.trim() || null,
        transportation: form.transportation,
        pickup_point: form.pickupPoint.trim() || null,

        declaration: form.declaration,
      };

      const { error } = await supabase
        .from("company_registrations")
        .insert([registrationData]);

      if (error) throw error;

      setStatus({
        type: "success",
        message:
          "Your company registration has been successfully submitted to KUJIF 2026. Thank you for registering!",
      });

      setForm(initialForm);
    } catch (error) {
      console.error("Supabase registration error:", error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "We could not submit your registration. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#D6DEE7] bg-white"
    >
      <div className="border-b border-[#DCE3EB] bg-[#F5F7FA] px-6 py-7 md:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1769C2]">
          KUJIF 2026
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#193653]">
          Company Registration Form
        </h3>
        <p className="mt-2 text-sm text-[#718096]">
          Please complete all required fields marked with an asterisk (*).
        </p>
      </div>

      <FormSection number="01" title="Company Profile">
        <Field label="Email" required>
          <TextInput name="email" type="email" value={form.email} onChange={updateField} />
        </Field>

        <Field label="Company Name" required>
          <TextInput name="companyName" value={form.companyName} onChange={updateField} />
        </Field>

        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Company Website">
            <TextInput name="website" type="url" value={form.website} onChange={updateField} placeholder="https://" />
          </Field>
          <Field label="Company Logo URL">
            <TextInput name="logoUrl" type="url" value={form.logoUrl} onChange={updateField} placeholder="https://" />
          </Field>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Industry / Sector" required>
            <TextInput name="industry" value={form.industry} onChange={updateField} />
          </Field>
          <Field label="Company Size (Approximate Number of Employees)">
            <TextInput name="companySize" value={form.companySize} onChange={updateField} placeholder="e.g. 50–100" />
          </Field>
        </div>

        <Field label="Brief Company Profile" required>
          <TextArea name="profile" value={form.profile} onChange={updateField} rows={5} />
        </Field>

        <Field label="Company Address" required>
          <TextInput name="address" value={form.address} onChange={updateField} />
        </Field>
      </FormSection>

      <FormSection number="02" title="Company Representative">
        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Representative Name" required>
            <TextInput name="representativeName" value={form.representativeName} onChange={updateField} />
          </Field>
          <Field label="Representative Designation" required>
            <TextInput name="designation" value={form.designation} onChange={updateField} />
          </Field>
          <Field label="Company Contact Email" required>
            <TextInput name="contactEmail" type="email" value={form.contactEmail} onChange={updateField} />
          </Field>
          <Field label="Phone Number" required>
            <TextInput name="phone" type="tel" value={form.phone} onChange={updateField} />
          </Field>
          <Field label="Alternative Contact Number">
            <TextInput name="alternativePhone" type="tel" value={form.alternativePhone} onChange={updateField} />
          </Field>
        </div>
      </FormSection>

      <FormSection number="03" title="Recruitment Requirements">
        <Field label="What opportunities are you offering?" required hint="Select all that apply.">
          <ChoiceGroup
            name="opportunities"
            options={recruitmentOptions}
            values={form.opportunities}
            onChange={(value) => toggleArrayValue("opportunities", value)}
          />
        </Field>

        <Field label="Job Titles and Number of Vacancies" required>
          <TextArea name="jobTitles" value={form.jobTitles} onChange={updateField} rows={5} placeholder="List each position and the number of vacancies." />
        </Field>

        <Field label="Relevant Schools / Disciplines" required hint="Select all that apply.">
          <ChoiceGroup
            name="schools"
            options={schools}
            values={form.schools}
            onChange={(value) => toggleArrayValue("schools", value)}
          />
        </Field>

        <Field label="Required Qualifications, Skills, and Experience" required>
          <TextArea name="qualifications" value={form.qualifications} onChange={updateField} rows={5} />
        </Field>

        <Field label="Internship Duration and Stipend (if applicable)">
          <TextArea name="internshipDetails" value={form.internshipDetails} onChange={updateField} rows={3} />
        </Field>

        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Work Location">
            <TextInput name="workLocation" value={form.workLocation} onChange={updateField} />
          </Field>

          <Field label="Employment Type">
            <select
              className={inputClass}
              name="employmentType"
              value={form.employmentType}
              onChange={updateField}
            >
              <option value="">Select an option</option>
              {employmentTypes.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Additional Recruitment Information">
          <TextArea name="additionalRecruitmentInfo" value={form.additionalRecruitmentInfo} onChange={updateField} rows={4} />
        </Field>
      </FormSection>

      <FormSection number="04" title="KUJIF 2026 Participation">
        <Field label="Will your company attend the physical fair?" required>
          <RadioGroup
            name="attendingFair"
            options={attendanceOptions}
            value={form.attendingFair}
            onChange={(value) => setForm((previous) => ({ ...previous, attendingFair: value }))}
          />
        </Field>

        <Field label="Number of Company Representatives Attending">
          <TextInput name="numberAttending" value={form.numberAttending} onChange={updateField} placeholder="e.g. 3" />
        </Field>

        <Field label="Names and Designations of Staff Attending">
          <TextArea name="attendingStaff" value={form.attendingStaff} onChange={updateField} rows={3} />
        </Field>

        <Field label="Booth, Equipment, or Other Special Requirements">
          <TextArea name="boothRequirements" value={form.boothRequirements} onChange={updateField} rows={3} />
        </Field>

        <Field label="Will your company require transportation assistance?" required>
          <RadioGroup
            name="transportation"
            options={attendanceOptions}
            value={form.transportation}
            onChange={(value) => setForm((previous) => ({ ...previous, transportation: value }))}
          />
        </Field>

        <Field label="Nearby Main Road / Preferred Pickup Point">
          <TextInput name="pickupPoint" value={form.pickupPoint} onChange={updateField} />
        </Field>
      </FormSection>

      <FormSection number="05" title="Declaration">
        <label className="flex cursor-pointer items-start gap-4 border border-[#DCE2E9] bg-[#F7F9FB] p-5">
          <input
            type="checkbox"
            name="declaration"
            checked={form.declaration}
            onChange={updateField}
            className="mt-1 h-5 w-5 accent-[#1769C2]"
            required
          />
          <span className="text-sm leading-7 text-[#40536A]">
            I confirm that the information provided is accurate and that our
            organization agrees to be contacted by the KUJIF team regarding
            this registration. <span className="font-bold text-red-600">*</span>
          </span>
        </label>
      </FormSection>

      <div className="bg-[#F5F7FA] px-6 py-8 md:px-10">
        {status.message && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-6 border p-4 text-sm leading-6 ${
              status.type === "success"
                ? "border-green-200 bg-green-50 text-green-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {status.message}
          </div>
        )}

        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="max-w-lg text-xs leading-6 text-[#718096]">
            Please review your information before submitting. The KUJIF team
            may contact your organization using the details provided.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-3 bg-[#1769C2] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#12549D] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
          >
            {submitting ? "Submitting..." : "Submit company registration"}
            {!submitting && <ArrowIcon />}
          </button>
        </div>
      </div>
    </form>
  );
}

/* -------------------------------------------------------
   Main website
------------------------------------------------------- */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-[#263E58]">

      {/* Top institutional header */}
      <div className="border-b border-[#E2E6EB] bg-white">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <a href="https://ku.edu.np/" target="_blank" rel="noreferrer">
              <img
                src="/ku-logo.png"
                alt="Kathmandu University"
                className="h-12 w-12 object-contain md:h-14 md:w-14"
              />
            </a>

            <div>
              <p className="font-serif text-lg leading-tight text-[#173653] md:text-[21px]">
                Kathmandu University
              </p>
              <p className="text-xs font-bold tracking-wide text-[#1769C2] md:text-sm">
                Job & Internship Fair
              </p>
              <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.13em] text-[#68788A] md:text-[10px]">
                KUJIF 2026 · 2nd Edition
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#register"
              className="bg-[#1769C2] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#12549D]"
            >
              Company Registration
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="border border-[#D7DEE7] px-3 py-2 text-[#173653] md:hidden"
            aria-label="Toggle navigation"
          >
            <span className="text-xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>

        {/* Breadcrumb line */}
        <div className="border-t border-[#E2E6EB]">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-2.5 text-xs text-[#718096] md:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <a href="https://ku.edu.np/" className="hover:text-[#1769C2]">
                Kathmandu University
              </a>
              <span>›</span>
              <span>Placement Cell</span>
              <span>›</span>
              <span className="font-semibold text-[#193653]">KUJIF 2026</span>
            </div>
            <span className="hidden md:block">Dhulikhel, Kavre, Nepal</span>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#E2E6EB] bg-white px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-[#193653]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#register"
                onClick={() => setMenuOpen(false)}
                className="bg-[#1769C2] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Company Registration
              </a>
            </div>
          </nav>
        )}
      </div>

      <main>

        {/* Hero */}
        <section id="home" className="border-b border-[#E2E6EB] bg-white">
          <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.5fr_0.7fr]">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.17em] text-[#1769C2]">
                Kathmandu University · 2nd Edition
              </p>

              <h1 className="max-w-4xl font-serif text-4xl font-semibold leading-[1.12] text-[#193653] md:text-6xl">
                Kathmandu University
                <span className="mt-2 block text-[#1769C2]">
                  Job & Internship Fair
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#586A7E] md:text-lg">
                Connecting academic talent with industry opportunity. Meet
                promising students and graduates, discover emerging talent,
                and build meaningful recruitment partnerships through KUJIF
                2026.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#register"
                  className="inline-flex items-center gap-3 bg-[#1769C2] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#12549D]"
                >
                  Register your company <ArrowIcon />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center border border-[#CBD5E1] px-6 py-4 text-sm font-semibold text-[#193653] transition hover:border-[#1769C2] hover:text-[#1769C2]"
                >
                  Learn about KUJIF
                </a>
              </div>
            </div>

            <aside className="border border-[#D7DEE7] bg-white">
              <div className="border-b border-[#D7DEE7] px-7 py-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1769C2]">
                  Event information
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#193653]">
                  KUJIF 2026
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#718096]">
                  Kathmandu University Job and Internship Fair
                </p>
              </div>

              <div className="divide-y divide-[#E2E6EB] px-7">
                <div className="py-5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8492A2]">
                    Organized by
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#193653]">
                    Kathmandu University Placement Cell
                  </p>
                </div>
                <div className="py-5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8492A2]">
                    Venue
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#193653]">
                    Kathmandu University, Dhulikhel
                  </p>
                </div>
                <div className="py-5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8492A2]">
                    Participation
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#193653]">
                    Companies and employers
                  </p>
                </div>
              </div>

              <div className="border-t-2 border-[#1769C2] bg-[#F5F7FA] px-7 py-5">
                <p className="text-sm font-semibold leading-6 text-[#193653]">
                  Connect with the next generation of professionals.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:px-8 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="About KUJIF"
                title="Where university talent meets industry opportunity."
                description="The Kathmandu University Job and Internship Fair brings organizations and students together to create meaningful connections between academic learning and professional opportunities."
              />

              <p className="max-w-2xl text-sm leading-8 text-[#586A7E]">
                KUJIF provides participating organizations with an opportunity
                to meet prospective employees, identify promising interns,
                communicate recruitment needs and engage directly with
                students from Kathmandu University.
              </p>

              <a
                href="#register"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#1769C2] hover:text-[#193653]"
              >
                Participate in KUJIF 2026 <ArrowIcon />
              </a>
            </div>

            <div className="border-t-2 border-[#193653] bg-[#F5F7FA] p-8 md:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1769C2]">
                The opportunity
              </p>

              <h3 className="mt-5 font-serif text-3xl font-semibold leading-snug text-[#193653]">
                One platform.
                <br />
                Multiple disciplines.
                <br />
                New possibilities.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#586A7E]">
                Engage with students and graduates from Engineering, Science,
                Law and Medical Sciences, and identify candidates whose skills
                match your organization's needs.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {["Recruitment", "Internships", "Networking", "Interviews"].map(
                  (item) => (
                    <div
                      key={item}
                      className="border-t border-[#D2DAE4] pt-4 text-sm font-semibold text-[#193653]"
                    >
                      <span className="mr-2 text-[#1769C2]">✓</span>
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Institutional access cards */}
        <section className="border-y border-[#E2E6EB] bg-[#F5F7FA] py-20 md:py-24">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <SectionHeading
              eyebrow="Institutional access"
              title="How KUJIF serves the university community"
              description="Direct opportunities for industry leaders, current KU students, and graduates to connect through the university's recruitment platform."
            />

            <div className="grid border border-[#D2DAE4] border-t-2 border-t-[#193653] bg-white md:grid-cols-3">
              {[
                {
                  audience: "For industry & government",
                  title: "Corporate Recruitment",
                  description:
                    "Meet prospective employees, identify emerging talent, and establish meaningful recruitment relationships with Kathmandu University.",
                  link: "Register as an employer",
                },
                {
                  audience: "For enrolled students",
                  title: "Career & Internship Opportunities",
                  description:
                    "Explore employment opportunities, internships, graduate trainee programs and connect with participating organizations.",
                  link: "Explore recruitment areas",
                },
                {
                  audience: "For graduates & alumni",
                  title: "Graduate Employment",
                  description:
                    "Connect with employers, discover professional opportunities and engage with organizations seeking KU graduates.",
                  link: "Learn about the fair",
                },
              ].map((item, index) => (
                <article
                  key={item.title}
                  className={`px-7 py-9 md:px-8 ${
                    index !== 2 ? "border-b md:border-b-0 md:border-r" : ""
                  } border-[#DCE2E9]`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#718096]">
                    {item.audience}
                  </p>
                  <h3 className="mt-5 font-serif text-[22px] font-semibold leading-snug text-[#193653]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#586A7E]">
                    {item.description}
                  </p>
                  <a
                    href={index === 0 ? "#register" : "#opportunities"}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#1769C2] hover:text-[#193653]"
                  >
                    {item.link} <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section id="benefits" className="scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <SectionHeading
              eyebrow="Why participate"
              title="Make your next great hire a KU connection."
              description="KUJIF offers companies an opportunity to engage with emerging professionals and build a stronger talent pipeline."
            />

            <div className="grid border-y border-[#D2DAE4] md:grid-cols-3">
              {benefits.map((item, index) => (
                <article
                  key={item.number}
                  className={`px-7 py-9 ${
                    index !== 2 ? "border-b md:border-b-0 md:border-r" : ""
                  } border-[#DCE2E9]`}
                >
                  <p className="font-serif text-2xl text-[#1769C2]">
                    {item.number}
                  </p>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#193653]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#586A7E]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Recruitment opportunities */}
        <section
          id="opportunities"
          className="scroll-mt-20 border-y border-[#E2E6EB] bg-[#F5F7FA] py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <SectionHeading
              eyebrow="Recruitment opportunities"
              title="What are you looking to recruit for?"
              description="Communicate your recruitment needs across different employment categories."
            />

            <div className="grid border-t border-[#D2DAE4] sm:grid-cols-2 lg:grid-cols-4">
              {opportunities.map((item, index) => (
                <article
                  key={item.number}
                  className={`border-b border-[#D2DAE4] px-6 py-8 ${
                    index !== 3 ? "sm:border-r" : ""
                  }`}
                >
                  <p className="font-serif text-2xl text-[#1769C2]">
                    {item.number}
                  </p>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-[#193653]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#586A7E]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section
          id="process"
          className="scroll-mt-20 py-20 md:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <SectionHeading
              eyebrow="How to participate"
              title="Your journey to KUJIF 2026."
              description="Follow these steps to register your organization, prepare your recruitment requirements and participate in the fair."
            />

            <div className="grid border-t border-[#D2DAE4] md:grid-cols-2">
              {processSteps.map((step, index) => (
                <article
                  key={step.number}
                  className={`border-b border-[#D2DAE4] py-7 md:px-7 ${
                    index % 2 === 0 ? "md:border-r" : ""
                  } ${index === 4 ? "md:col-span-2 md:max-w-2xl" : ""}`}
                >
                  <div className="flex items-start gap-5">
                    <span className="font-serif text-xl text-[#1769C2]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#193653]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#586A7E]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Registration */}
        <section
          id="register"
          className="scroll-mt-20 border-y border-[#E2E6EB] bg-[#F5F7FA] py-20 md:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <SectionHeading
              eyebrow="Company registration"
              title="Register your organization for KUJIF 2026."
              description="Complete the registration form below. Fields marked with an asterisk are mandatory."
            />

            <CompanyRegistrationForm />
          </div>
        </section>

        {/* Contact */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1769C2]">
              Contact
            </p>

            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#193653] md:text-3xl">
              Kathmandu University Placement Cell
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#586A7E]">
              For questions about company registration, recruitment
              requirements or participation in KUJIF 2026, contact the
              Kathmandu University Placement Cell.
            </p>

            <a
              href="mailto:placement@ku.edu.np"
              className="mt-7 inline-flex items-center gap-3 border border-[#1769C2] px-6 py-3 text-sm font-semibold text-[#1769C2] transition hover:bg-[#1769C2] hover:text-white"
            >
              Contact the Placement Cell <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      {/* University-style footer */}
      <footer className="bg-[#193653] text-white">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 md:grid-cols-2 md:px-8 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/ku-logo.png"
                alt="Kathmandu University"
                className="h-12 w-12 object-contain"
              />
              <div>
                <p className="font-serif text-base font-semibold">
                  Kathmandu University
                </p>
                <p className="mt-1 text-xs text-white/70">
                  KUJIF 2026 · 2nd Edition
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Kathmandu University Job and Internship Fair. Connecting
              organizations with emerging talent.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white">
              Explore
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
              <a href="#about" className="hover:text-white">About KUJIF</a>
              <a href="#benefits" className="hover:text-white">Why Participate</a>
              <a href="#process" className="hover:text-white">Registration Process</a>
              <a href="#register" className="hover:text-white">Company Registration</a>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white">
              University
            </h3>
            <p className="mt-5 text-sm leading-7 text-white/70">
              Kathmandu University
              <br />
              Dhulikhel, Kavrepalanchok, Nepal
            </p>
            <a
              href="https://ku.edu.np/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-white underline underline-offset-4"
            >
              ku.edu.np
            </a>
          </div>
        </div>

        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-5 text-xs text-white/60 md:flex-row md:justify-between md:px-8">
            <p>© 2026 Kathmandu University Placement Cell.</p>
            <p>Kathmandu University Job and Internship Fair</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
