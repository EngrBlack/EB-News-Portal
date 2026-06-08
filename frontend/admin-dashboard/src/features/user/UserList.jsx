import { ClipLoader } from "react-spinners";
import UserItem from "./UserItem";
import Menus from "../../components/ui/Menus";

const headers = [
  "ID",
  "Name",
  "Category",
  "Role",
  "Image",
  "Email",
  "Status",
  "Actions",
];

function UserList({ users, isLoading, optimisticDeleteUser, onEdit }) {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <ClipLoader color="hsl(221, 83%, 53%)" size={40} />
      </div>
    );
  }

  return (
    <div className="card">
      <div className="table-container">
        <table className="table">
          <thead className="table-header">
            <tr className="table-row">
              {headers.map((header, i) => (
                <th key={i} className="table-head">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <>
              {users?.map((user) => (
                <UserItem
                  key={user._id}
                  user={user}
                  onEdit={() => onEdit(user)}
                  optimisticDeleteUser={optimisticDeleteUser}
                />
              ))}
            </>

            <>
              {users?.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="table-cell text-center py-8 text-muted-foreground "
                  >
                    No Users found
                  </td>
                </tr>
              )}
            </>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
    </div>
  );
}

export default UserList;
