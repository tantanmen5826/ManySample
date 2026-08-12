using ManySample.Areas.Board.Models;
using ManySample.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ManySample.Areas.Board.Controllers
{
    [Area("Board")]
    public class PostController : Controller
    {
        private readonly MessageBoardContext _context;

        public PostController(MessageBoardContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var orderList = _context.Posts.OrderByDescending(p => p.CreatedAt).ToList();
            return View(orderList);
        }

        public ActionResult Search(string keyword)
        {
            var posts = _context.Posts.ToList();  // キーワード検索の処理

            if (!string.IsNullOrEmpty(keyword))
            {
                posts = posts.Where(st => st.Message.Contains(keyword)).OrderByDescending(st => st.CreatedAt).ToList();  // キーワード検索の処理
            }

            return PartialView("_PostListPartial", posts);
        }

        public IActionResult Create()
        {
            return View(new PostViewModel());
        }

        [HttpPost]
        public IActionResult Create(PostViewModel post)
        {
            if (!ModelState.IsValid)
            {
                return View(post);
            }

            post.CreatedAt = DateTime.Now;
            _context.Posts.Add(post);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }

        [HttpGet]
        public IActionResult Edit(int id)
        {
            var post = _context.Posts.FirstOrDefault(p => p.Id == id);
            if (post == null)
            {
                return NotFound();
            }

            var viewModel = new PostViewModel
            {
                Id = post.Id,
                Author = post.Author,
                Message = post.Message,
                CreatedAt = post.CreatedAt
            };

            return View("Create", viewModel); // Createビューを再利用
        }

        [HttpPost]
        public IActionResult Edit(PostViewModel post)
        {
            if (!ModelState.IsValid)
            {
                return View(post);
            }

            var entity = _context.Posts.FirstOrDefault(p => p.Id == post.Id);
            if (entity == null)
            {
                return NotFound();
            }

            entity.Author = post.Author;
            entity.Message = post.Message;
            _context.SaveChanges();

            return RedirectToAction("Index");
        }

        [HttpPost]
        public IActionResult Delete(int[] selectedIds)
        {
            if (selectedIds == null || selectedIds.Length == 0)
            {
                // 削除対象なしのケースの処理（エラーメッセージ表示など）
                return RedirectToAction(nameof(Index));
            }

            var postsToDelete = _context.Posts.Where(p => selectedIds.Contains(p.Id)).ToList();

            if (postsToDelete.Any())
            {
                _context.Posts.RemoveRange(postsToDelete);
                _context.SaveChanges();
            }

            return RedirectToAction(nameof(Index));
        }
    }
}
