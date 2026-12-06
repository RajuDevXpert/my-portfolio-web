"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/schemas/contact";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "@/components/common/SectionWrapper";
import { FormInputField } from "@/components/common/form/FormInputField";
import { portfolioData } from "@/data/common/portfolio";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import Link from "next/link";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { sendSMS } from "@/actions/sendSMS";
import { toast } from "react-toastify";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    const toastId = toast.loading("Sending your message...");
    
    try {
      // Using environment variables from .env.local
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;


      if (!serviceId || !templateId || !publicKey) {
        toast.update(toastId, { 
          render: "EmailJS keys are missing in .env.local", 
          type: "error", 
          isLoading: false, 
          autoClose: 5000 
        });
        setIsSubmitting(false);
        return;
      }

      // 1. Send Email via EmailJS
      const emailResponse = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          subject: values.subject,
          message: values.message,
          to_name: "Raju",
        },
        publicKey
      );

      if (emailResponse.status === 200) {
        // Try to send SMS notification
        try {
          const smsResult = await sendSMS(values);
          if (smsResult.success) {
            toast.update(toastId, { 
              render: "Success! Message sent & SMS notification delivered.", 
              type: "success", 
              isLoading: false, 
              autoClose: 3000 
            });
          } else {
            // If SMS fails but email was sent, still count as success but mention SMS
            toast.update(toastId, { 
              render: "Message sent! (SMS notification failed but email is on its way)", 
              type: "warning", 
              isLoading: false, 
              autoClose: 5000 
            });
          }
        } catch (smsError) {
          toast.update(toastId, { 
            render: "Message sent via email!", 
            type: "success", 
            isLoading: false, 
            autoClose: 3000 
          });
        }
        form.reset();
      }
    } catch (error) {
      console.error("Error:", error);
      toast.update(toastId, { 
        render: `Failed to send: ${error?.text || "Please try again later"}`, 
        type: "error", 
        isLoading: false, 
        autoClose: 4000 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const WhatsAppIcon = (props) => (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );

  const contactInfo = [
    { 
      icon: Mail, 
      label: "Email Me", 
      value: portfolioData.contact.email, 
      href: `mailto:${portfolioData.contact.email}` 
    },
    { 
      icon: Phone, 
      label: "Call Me", 
      value: portfolioData.contact.phone, 
      href: `tel:${portfolioData.contact.phone}` 
    },
    { 
      icon: WhatsAppIcon, 
      label: "WhatsApp", 
      value: "Chat on WhatsApp", 
      href: `https://wa.me/${portfolioData.contact.whatsapp}`,
      color: "text-[#25D366]"
    },
    { 
      icon: MapPin, 
      label: "Location", 
      value: portfolioData.contact.address, 
      href: portfolioData.contact.googleMaps 
    },
  ];

  return (
    <SectionWrapper id="contact" className="py-12 sm:py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start max-w-6xl mx-auto">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4 sm:mb-6">
            Let&apos;s Build Something <span className="text-primary">Great</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-8 sm:mb-12 leading-relaxed">
            I&apos;m currently available for freelance work and full-time opportunities. 
            If you have a project in mind or just want to say hi, feel free to reach out!
          </p>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {contactInfo.map((info, idx) => (
              <Link 
                key={idx} 
                href={info.href} 
                target={info.href.startsWith('http') ? "_blank" : undefined}
                className="group p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-background border-2 border-primary/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary/30 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)]"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary/5 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/10 transition-colors">
                  <info.icon className={`h-5 w-5 sm:h-7 sm:w-7 ${info.color || 'text-primary'} group-hover:scale-110 transition-transform`} />
                </div>
                <h4 className="font-bold text-foreground mb-1 text-base sm:text-lg">{info.label}</h4>
                <p className="text-xs sm:text-sm text-muted-foreground break-all">{info.value}</p>
              </Link>
            ))}
          </div>
        </div>
        
        <Card className="border-primary/5 shadow-2xl">
          <CardHeader className="px-4 sm:px-6">
            <CardTitle className="text-lg sm:text-xl">Send a Message</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              I usually respond within a few hours.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <FormInputField
                    control={form.control}
                    name="name"
                    label="Name"
                    placeholder="Your Name"
                  />
                  <FormInputField
                    control={form.control}
                    name="email"
                    label="Email"
                    placeholder="Your Email"
                  />
                </div>
                <FormInputField
                  control={form.control}
                  name="subject"
                  label="Subject"
                  placeholder="Project Inquiry"
                />
                <FormInputField
                  control={form.control}
                  name="message"
                  label="Message"
                  placeholder="Tell me about your project..."
                  isTextarea={true}
                />
                <Button 
                  type="submit" 
                  className="w-full h-11 sm:h-12 text-sm sm:text-base md:text-lg rounded-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
}
