import type { Service } from "@/lib/types";
import Link from "next/link";
interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 p-5 transition hover:shadow-md">
      <h3 className="text-lg font-semibold">{service.name}</h3>
      <p className="mt-2 text-sm text-gray-600">{service.description}</p>
      <div className="flex justify-between items-center mt-auto pt-4">
        <span className="font-medium">
          {service.durationMin} хв · {service.price} ₴
        </span>

        <Link
          href={`/services/${service.id}`}
          className="rounded-lg bg-black px-5 py-2 text-sm text-white hover:bg-gray-800"
        >
          Записатись
        </Link>
      </div>
    </article>
  );
}
