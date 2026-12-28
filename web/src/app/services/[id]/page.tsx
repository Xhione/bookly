import DatePicker from "@/components/DatePicker";
import { getServiceById, services } from "@/lib/mock-services";
import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[id]">) {
  const { id } = await params;
  const service = getServiceById(id);

  if (!service) notFound();
  return (
    <section className=" flex flex-1 flex-col gap-2 justify-center items-center">
      <h1 className="text-3xl">{service.name}</h1>
      <p>{service.description}</p>
      <span className="font-medium">
        {service.durationMin} хв · {service.price} ₴
      </span>
      <DatePicker />
      <Link
        href="/"
        className="rounded-lg bg-black px-5 py-2 text-sm text-white hover:bg-gray-800"
      >
        Підтвердити запис
      </Link>
    </section>
  );
}
