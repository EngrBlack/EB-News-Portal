import {
  HiCalendar,
  HiEnvelope,
  HiMapPin,
  HiOutlineMapPin,
  HiPhone,
} from "react-icons/hi2";
import ContactCard from "../../components/ContactCard";
import { formatId } from "../../utils/helper";

function AuthorDetails({ author }) {
  console.log(author);
  return (
    <div className="flex flex-col xl:flex-row">
      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <figure className="w-25 aspect-square overflow-hidden relative max-w-30 border-3 border-brown-300 rounded-full">
            <img
              src={author?.photo || "./user.jpg"}
              alt={author?.name || "User"}
              className="object-cover w-full h-full"
            />
          </figure>
        </div>
        <p className="bg-gradient-to-r from-gradient-1 to-gradient-2 text-cream-200 rounded-full py-0.5 px-3 font-pacifico tracking-widest md:text-xl">
          {author?.name || ""}
        </p>
        <p className="  text-sm text-center">
          Author : {formatId(author?._id, 10)}
        </p>
      </div>

      <div className="flex flex-col gap-2 p-4 px-2 md:px-4">
        <ContactCard icon={<HiEnvelope />}>{author?.email}</ContactCard>
        {author?.contact && (
          <ContactCard icon={<HiPhone />}>{author?.contact}</ContactCard>
        )}
        {author?.bio && (
          <ContactCard icon={<HiPhone />}>{author?.bio}</ContactCard>
        )}
        {author?.address && (
          <ContactCard icon={<HiOutlineMapPin />}>
            {author?.address}
          </ContactCard>
        )}
        {/* <ContactCard icon={<HiCalendar />}>
          {createdAt ? formatDate(createdAt) : "N/A"}
        </ContactCard> */}
      </div>
    </div>
  );
}

export default AuthorDetails;
