using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ToDo
{
    public class Event
    {
        public int EventsId { get; set; } // Az adatbázisodban: events_id
        public string Title { get; set; }
        public string Description { get; set; }
        public DateTime Date { get; set; }

        // A teljes User objektumot beágyazzuk az Event-be
        public User Organizer { get; set; }
    }
}
