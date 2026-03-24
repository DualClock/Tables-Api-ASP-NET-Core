using System;
using System.Collections.Generic;
using System.Text;

namespace TablesApi.Core.Models
{
    public class Reviews
    {
        public int Id { get; set; }

        public int TableId {  get; set; }

        public int Rating {  get; set; }

        public string? Comment {  get; set; }
        public string? CreatedAt {  get; set; }
    }
}
