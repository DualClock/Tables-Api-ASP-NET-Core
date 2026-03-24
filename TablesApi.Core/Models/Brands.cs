using System;
using System.Collections.Generic;
using System.Text;

namespace TablesApi.Core.Models
{
    public class Brands
    {
        public int Id { get; set; }

        public string? Name { get; set; }

        public string? Country {  get; set; }

        public string? Website {  get; set; }

        public DateTime CreatedAt { get; set; }
    }
}
