using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace pz3_2_asp.Server.Models
{
    public class Kursant
    {
        public int Id { get; set; }

        public string Name { get; set; }

        public int Age { get; set; }

        [Column("military_rank")]
        public string MilitaryRank { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; }
    }
}
