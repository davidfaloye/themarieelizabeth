import { Phone, MapPin, Clock } from "lucide-react";

const ContactInfo = () => {
  const contactItems = [
    {
      icon: Phone,
      label: "Call Us",
      value: "(555) 123-4567",
      color: "bg-coral-light",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "123 Sunshine Lane",
      color: "bg-sky-light",
    },
    {
      icon: Clock,
      label: "Opening",
      value: "Spring 2026",
      color: "bg-sunshine/40",
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 md:gap-10">
      {contactItems.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-3 group cursor-default"
        >
          <div
            className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
          >
            <item.icon className="w-5 h-5 text-foreground/80" />
          </div>
          <div className="text-left">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-body font-semibold">
              {item.label}
            </p>
            <p className="text-foreground font-body font-medium">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
