using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.Data.SqlClient;
using MySqlConnector;

namespace ToDo
{
    public class Db
    {
        public List<Event> GetAll(string connectionString = "database=todo;password=;user=root;server=localhost;port=3306;")
        {
            var events = new List<Event>();
            var query = @"
                SELECT 
                    e.events_id AS EventId,
                    e.title AS EventTitle,
                    e.description AS EventDescription,
                    e.date AS EventDate,
                    u.user_id AS UserId,
                    u.name AS UserName,
                    u.email AS UserEmail,
                    u.birthday AS UserBirthday
                FROM events e
                INNER JOIN users u ON e.user_id = u.user_id";

            using var conn = new MySqlConnection(connectionString);
            using var cmd = new MySqlCommand(query, conn);

            conn.Open();
            using var reader = cmd.ExecuteReader();

            while (reader.Read())
            {
                // 1. lépés: Példányosítjuk a belső User objektumot
                var user = new User()
                {
                    Id = Convert.ToInt32(reader["UserId"]),
                    Name = reader["UserName"].ToString(),
                    Email = reader["UserEmail"].ToString(),
                    Birthday = Convert.ToDateTime(reader["UserBirthday"])
                };

                // 2. lépés: Példányosítjuk az Event objektumot, és átadjuk neki a fenti user-t
                var ev = new Event()
                {
                    EventsId = Convert.ToInt32(reader["EventId"]),
                    Title = reader["EventTitle"].ToString(),
                    Description = reader["EventDescription"].ToString(),
                    Date = Convert.ToDateTime(reader["EventDate"]),

                    // Összekapcsolás: Az Event 'Organizer' tulajdonsága megkapja a teljes User példányt
                    Organizer = user
                };

                // 3. lépés: A kész objektumot hozzáadjuk a visszaadandó listához
                events.Add(ev);
            }
            return events;
        }
    }
}
