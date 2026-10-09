import Image from "next/image";
import Link from "next/link";
import { publications } from "@/lib/publications";

const ME = "Reece O'Mahoney";

function Authors({ authors }: { authors: string }) {
  return authors.split(", ").map((name, i) => (
    <span key={name}>
      {i > 0 && ", "}
      {name === ME ? <strong className="text-fg">{name}</strong> : name}
    </span>
  ));
}

export function PublicationList() {
  return (
    <ul className="space-y-6">
      {publications.map((pub) => {
        const page = pub.page === false ? null : `/publications/${pub.slug}`;
        return (
          <li key={pub.slug} className="flex gap-4">
            {page ? (
              <Link href={page} className="mt-1 shrink-0">
                <Image
                  src={`${page}/thumb.gif`}
                  alt=""
                  width={120}
                  height={68}
                  className="w-[96px] rounded-sm sm:w-[120px]"
                />
              </Link>
            ) : (
              <div className="w-[96px] shrink-0 sm:w-[120px]" />
            )}
            <div>
              {page ? (
                <Link href={page} className="font-bold text-fg">
                  {pub.title}
                </Link>
              ) : (
                <a href={pub.arxiv} className="font-bold text-fg">
                  {pub.title}
                </a>
              )}
              <span className="text-muted"> · {pub.venue}</span>
              <p className="text-sm text-muted">
                <Authors authors={pub.authors} />
              </p>
              <p className="text-sm">
                <a href={pub.arxiv}>[Paper]</a>
                {pub.code && (
                  <>
                    {" "}
                    <a href={pub.code}>[Code]</a>
                  </>
                )}
                {page && (
                  <>
                    {" "}
                    <Link href={page}>[Website]</Link>
                  </>
                )}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
