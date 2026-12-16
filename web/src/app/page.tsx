import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/mock-services";

export default function Home() {
  return (
    <section className=" max-w-[1280px] mx-auto">
      <h1 className="text-3xl py-3">Послуги</h1>
      <p className="text-lg py-2">Оберіть послугу</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          return <ServiceCard key={service.id} service={service} />;
        })}
      </div>
    </section>
  );
}
