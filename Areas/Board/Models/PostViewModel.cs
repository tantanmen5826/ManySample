using System;
using System.ComponentModel.DataAnnotations;

namespace ManySample.Areas.Board.Models
{
    public class PostViewModel
    {
        public int Id { get; set; } // 投稿ID（将来的な拡張用）
        [Required(ErrorMessage = "投稿者名は必須です。")]
        public string? Author { get; set; } = string.Empty; // 投稿者名
        public string Message { get; set; } = string.Empty; // 投稿内容
        public DateTime CreatedAt { get; set; } = DateTime.Now; // 投稿日時
    }
}