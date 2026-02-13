"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/shared/PageHero";
import { Phone, GraduationCap, Mail, MapPin, Clock } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Navbar2 from "@/components/Navbar2";

const reasonOptions = [
  "I want to enroll",
  "I have a question about financial aid",
  "I want to speak with an advisor",
  "Other",
];

const programOptions = [
  "English Language Programs",
  "Information Technology",
  "Culinary Arts",
  "Dental Laboratory Technology",
  "Business Administration",
  "Early Childhood Education",
  "Technical & Business English",
  "Massage Therapy",
  "Cosmetology",
  "I need help choosing a program",
];

const studentTypeOptions = [
  "First-time College Student",
  "Transfer Student",
  "International Student (F-1 Visa, M-1, J-1)",
  "Military/Veteran",
  "Returning Student",
  "Other",
];


const residencyOptions = [
  "U.S. Citizen",
  "U.S. Permanent Resident (Green Card holder)",
  "International Student (F-1 & J-1 Visa)",
  "Other (please specify)",
  "Currently serving in the U.S. Military",
  "Veteran",
  "None",
];
const militaryOptions = [
  "Currently serving in the U.S. Military",
  "Veteran",
  "None",
];
const startOptions = [
  "2025 Spring (1/13)",
  "2025 Summer (06/02)",
  "2025 Fall (08/18)",
  "2025 Winter (10/27)",
];

const hearAboutOptions = [
  "Google Search",
  "Instagram",
  "Facebook",
  "Youtube",
  "Online Ad",
  "Friend/Family (Columbia College graduate)",
  "Friend/Family (non-graduate)",
  "Current Student",
  "Columbia College Employee",
  "High School Visit / Counselor",
  "College Fair / Event",
  "Employer Referral",
  "School Visit",
  "Event",
  "Other",
];

const contactMethodOptions = ["Email", "Phone Call", "Text", "Any"];

// Schema for "Other" reason
const otherReasonSchema = z.object({
  reason: z.literal("Other"),
  otherReason: z
    .string()
    .trim()
    .min(1, "Please specify your reason")
    .max(500, "Must be less than 500 characters"),
  hearAbout: z.string().min(1, "Please select an option"),
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(100, "Must be less than 100 characters"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(100, "Must be less than 100 characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(255, "Must be less than 255 characters"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone is required")
    .max(20, "Must be less than 20 characters"),
  contactMethod: z.string().min(1, "Please select a contact method"),
  comments: z.string().max(1000, "Must be less than 1000 characters").optional(),
});

// Schema for enrollment reason
const enrollReasonSchema = z.object({
  reason: z.string().min(1, "Please select a reason"),
  program: z.string().min(1, "Please select a program"),
  studentType: z
    .array(z.string())
    .min(1, "Please select at least one student type"),
  residency: z.string().min(1, "Please select your residency status"),
  military: z.string().min(1, "Please select your military status"),
  startTerm: z.string().min(1, "Please select a start term"),
  hearAbout: z.string().min(1, "Please select an option"),
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(100, "Must be less than 100 characters"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(100, "Must be less than 100 characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(255, "Must be less than 255 characters"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone is required")
    .max(20, "Must be less than 20 characters"),
  contactMethod: z.string().min(1, "Please select a contact method"),
  comments: z.string().max(1000, "Must be less than 1000 characters").optional(),
});

const ContactUs = () => {
  const [selectedReason, setSelectedReason] = useState("");
  const { toast } = useToast();
  const isOther = selectedReason === "Other";

  const enrollForm = useForm<z.infer<typeof enrollReasonSchema>>({
    resolver: zodResolver(enrollReasonSchema),
    defaultValues: {
      reason: "",
      program: "",
      studentType: [],
      residency: "",
      startTerm: "",
      hearAbout: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      contactMethod: "",
      comments: "",
    },
  });

  const otherForm = useForm<z.infer<typeof otherReasonSchema>>({
    resolver: zodResolver(otherReasonSchema),
    defaultValues: {
      reason: "Other" as const,
      otherReason: "",
      hearAbout: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      contactMethod: "",
      comments: "",
    },
  });

  const handleReasonChange = (value: string) => {
    setSelectedReason(value);
    if (value === "Other") {
      otherForm.setValue("reason", "Other");
    } else {
      enrollForm.setValue("reason", value);
    }
  };

  const onSubmitEnroll = (data: z.infer<typeof enrollReasonSchema>) => {
    console.log("Enroll form submitted:", data);
    toast({
      title: "Form Submitted",
      description: "Thank you for reaching out! We'll get back to you soon.",
    });
    enrollForm.reset();
    setSelectedReason("");
  };

  const onSubmitOther = (data: z.infer<typeof otherReasonSchema>) => {
    console.log("Other form submitted:", data);
    toast({
      title: "Form Submitted",
      description: "Thank you for reaching out! We'll get back to you soon.",
    });
    otherForm.reset();
    setSelectedReason("");
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Main Office",
      value: "(703) 206-0508",
      href: "tel:7032060508",
    },
    {
      icon: GraduationCap,
      label: "Admissions",
      value: "info@ccdc.edu",
      href: "mailto:info@ccdc.edu",
    },
    {
      icon: Mail,
      label: "Student Services",
      value: "studentservices@ccdc.edu",
      href: "mailto:studentservices@ccdc.edu",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "8620 Westwood Center Drive, Vienna, VA 22182",
      href: "https://maps.google.com/?q=8620+Westwood+Center+Drive+Vienna+VA+22182",
    },
    {
      icon: Clock,
      label: "Office Hours",
      value: "Monday – Friday, 8:30 AM – 5:00 PM",
    },
  ];

  // Shared fields component
  const SharedFields = ({ form }: { form: any }) => (
    <>
      {/* How did you hear about us */}
      <FormField
        control={form.control}
        name="hearAbout"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              How did you hear about us? <span className="text-destructive">*</span>
            </FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {hearAboutOptions.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Name fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                First Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Last Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      {/* Email */}
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Email <span className="text-destructive">*</span>
            </FormLabel>
            <FormControl>
              <Input type="email" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Phone */}
      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Phone <span className="text-destructive">*</span>
            </FormLabel>
            <FormControl>
              <Input type="tel" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Preferred contact method */}
      <FormField
        control={form.control}
        name="contactMethod"
        render={({ field }) => (
          <FormItem>
            <FormLabel>What is your preferred method of contact?</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={field.onChange}
                value={field.value}
                className="space-y-2 mt-2"
              >
                {(isOther
                  ? ["Email", "Phone Call", "Any"]
                  : contactMethodOptions
                ).map((method) => (
                  <div key={method} className="flex items-center space-x-2">
                    <RadioGroupItem value={method} id={`contact-${method}`} />
                    <Label htmlFor={`contact-${method}`} className="font-normal cursor-pointer">
                      {method}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Additional Comments */}
      <FormField
        control={form.control}
        name="comments"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Additional Comments</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Any additional questions or comments..."
                className="min-h-[120px]"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <Button
        type="submit"
        className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
      >
        Submit
      </Button>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar2 />
      {/* <PageHero breadcrumb="Home / Contact Us" title="Contact Us" /> */}

      <main className="flex-1 mt-40">
        <section className="py-16">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Form Column */}
              <div className="lg:col-span-2">
                <h1 className="text-6xl font-oswald mb-6">Contact Us</h1>
                <p className="text-muted-foreground mb-8">
                  We are here to help you with any questions or concerns you may
                  have. Please feel free to reach out to us through the contact
                  form below.
                </p>

                {/* Reason Dropdown (always visible) */}
                <div className="mb-6">
                  <Label className="text-sm font-medium mb-2 block">
                    What&apos;s your main reason for reaching out?
                  </Label>
                  <Select onValueChange={handleReasonChange} value={selectedReason}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      {reasonOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Enrollment Form */}
                {selectedReason && !isOther && (
                  <Form {...enrollForm}>
                    <form
                      onSubmit={enrollForm.handleSubmit(onSubmitEnroll)}
                      className="space-y-6"
                    >
                      {/* Program */}
                      <FormField
                        control={enrollForm.control}
                        name="program"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              What program are you interested in?{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {programOptions.map((opt) => (
                                  <SelectItem key={opt} value={opt}>
                                    {opt}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Student Type (checkboxes) */}
                      <FormField
                        control={enrollForm.control}
                        name="studentType"
                        render={() => (
                          <FormItem>
                            <FormLabel>
                              What type of student are you?{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <div className="space-y-2 mt-2">
                              {studentTypeOptions.map((type) => (
                                <FormField
                                  key={type}
                                  control={enrollForm.control}
                                  name="studentType"
                                  render={({ field }) => (
                                    <div className="flex items-center space-x-2">
                                      <Checkbox
                                        checked={field.value?.includes(type)}
                                        onCheckedChange={(checked) => {
                                          const current = field.value || [];
                                          if (checked) {
                                            field.onChange([...current, type]);
                                          } else {
                                            field.onChange(
                                              current.filter(
                                                (v: string) => v !== type
                                              )
                                            );
                                          }
                                        }}
                                      />
                                      <Label className="font-normal cursor-pointer">
                                        {type}
                                      </Label>
                                    </div>
                                  )}
                                />
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Residency Status (radio) */}
                      <FormField
                        control={enrollForm.control}
                        name="residency"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              What is your residency/status?{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="space-y-2 mt-2"
                              >
                                {residencyOptions.map((opt) => (
                                  <div
                                    key={opt}
                                    className="flex items-center space-x-2"
                                  >
                                    <RadioGroupItem
                                      value={opt}
                                      id={`residency-${opt}`}
                                    />
                                    <Label
                                      htmlFor={`residency-${opt}`}
                                      className="font-normal cursor-pointer"
                                    >
                                      {opt}
                                    </Label>
                                  </div>
                                ))}
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {/* Military Status (radio) */}
                      <FormField
                        control={enrollForm.control}
                        name="military"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Military/Veteran{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="space-y-2 mt-2"
                              >
                                {militaryOptions.map((opt) => (
                                  <div
                                    key={opt}
                                    className="flex items-center space-x-2"
                                  >
                                    <RadioGroupItem
                                      value={opt}
                                      id={`military-${opt}`}
                                    />
                                    <Label
                                      htmlFor={`military-${opt}`}
                                      className="font-normal cursor-pointer"
                                    >
                                      {opt}
                                    </Label>
                                  </div>
                                ))}
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Start Term */}
                      <FormField
                        control={enrollForm.control}
                        name="startTerm"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              When would you like to start?{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {startOptions.map((opt) => (
                                  <SelectItem key={opt} value={opt}>
                                    {opt}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <SharedFields form={enrollForm} />
                    </form>
                  </Form>
                )}

                {/* Other Reason Form */}
                {isOther && (
                  <Form {...otherForm}>
                    <form
                      onSubmit={otherForm.handleSubmit(onSubmitOther)}
                      className="space-y-6"
                    >
                      {/* Other reason text */}
                      <FormField
                        control={otherForm.control}
                        name="otherReason"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Please specify other reason for reaching out
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Please specify your reason..."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <SharedFields form={otherForm} />
                    </form>
                  </Form>
                )}
              </div>

              {/* Contact Info Sidebar */}
              <div className="lg:col-span-1">
                <div className="space-y-5">
                  {contactInfo.map((info, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <info.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-primary hover:underline text-sm"
                            target={
                              info.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              info.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground text-sm">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactUs;
