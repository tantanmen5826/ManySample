using ManySample.Areas.Dialog.Data;
using ManySample.Areas.Dialog.Models;
using Microsoft.AspNetCore.Mvc;
using static ManySample.Areas.Dialog.Models.DialogViewModel;

namespace ManySample.Areas.Dialog.Controllers
{
    [Area("Dialog")]
    public class DialogController : Controller
    {
        public IActionResult Index()
        {
            var list = new List<CodeItem>
            {
                new CodeItem { Code = "A01", Name = "りんご" },
                new CodeItem { Code = "B02", Name = "ばなな" },
                new CodeItem { Code = "C03", Name = "さくらんぼ" }
            };

            var viewModel = new DialogViewModel();
            viewModel.CodeItemList = list;

            return View(viewModel); // Index.cshtml
        }
    }
}
