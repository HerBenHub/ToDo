import { useState, useEffect } from "react";
import axios from 'axios';



export default function Lista() {
    const[fel, SetFel] = useState([]);

    useEffect(() => {
    axios.get("http://localhost:3000/users")
    .then((response) => {
        SetFel(response.data);
    }).catch((error) => {
        console.error("Hiba a lekérdezés során", error);
    });
}, []); 

  return (
    <>
      <div className="container">
        <div className="row">
          <table class="table">
            <thead>
              <tr>
                <th scope="col">#Id</th>
                <th scope="col">Név</th>
                <th scope="col">Email</th>
                <th scope="col">Születésnap</th>
              </tr>
            </thead>
            <tbody class="table-group-divider">
                {fel.map((fel) => (
                    <tr key={fel.user_id}>
                        <td>{fel.user_id}</td>
                        <td>{fel.name}</td>
                        <td>{fel.email}</td>
                        <td>{fel.birthday}</td>
                    </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
