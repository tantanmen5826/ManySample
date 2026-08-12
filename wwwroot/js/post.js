"use strict";
/// <reference path="../typings/axios/index.d.ts" />
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('CreateForm')) {
        pt.postCreate.init();
    }
    else {
        pt.postIndex.init();
    }
});
///
var pt;
(function (pt) {
    var _a, _b;
    class postIndex {
    }
    _a = postIndex;
    postIndex.init = () => {
        const masterCheckbox = document.getElementById("checkAll");
        if (masterCheckbox) {
            const checkboxes = document.querySelectorAll(`input[name="selectedIds"]`);
            masterCheckbox === null || masterCheckbox === void 0 ? void 0 : masterCheckbox.addEventListener("change", () => {
                checkboxes.forEach(cb => cb.checked = masterCheckbox.checked);
            });
        }
        const buttonDelete = document.getElementById("buttonDelete");
        if (buttonDelete) {
            buttonDelete.addEventListener("click", (e) => {
                if (!confirm("削除してよろしいですか？。")) {
                    e.preventDefault();
                }
            });
        }
        const buttonSearch = document.getElementById("btnSearch");
        if (buttonSearch) {
            buttonSearch.addEventListener("click", (e) => __awaiter(_a, void 0, void 0, function* () {
                const keyword = document.getElementById('searchKeyword').value;
                const response = yield axios.get('/Board/Post/Search', {
                    params: { keyword: keyword }
                });
                document.getElementById("searchResult").innerHTML = response.data;
                pt.postIndex.init();
            }));
        }
    };
    pt.postIndex = postIndex;
    class postCreate {
    }
    _b = postCreate;
    postCreate.init = () => {
        const form = document.getElementById('CreateForm');
        const messageDiv = document.getElementById('message');
        if (form) {
            form.addEventListener('submit', (e) => __awaiter(_b, void 0, void 0, function* () {
                var _c;
                e.preventDefault();
                const authorInput = document.getElementById('Author').value;
                const messageInput = document.getElementById('Message').value;
                const id = document.getElementById('Id').value;
                const postData = {
                    Id: id ? parseInt(id) : 0,
                    Author: authorInput,
                    Message: messageInput
                };
                try {
                    let url = (_c = form.getAttribute('action')) !== null && _c !== void 0 ? _c : '/Board/Post/Create';
                    const response = yield axios.post(url, postData, {
                        headers: {
                            'RequestVerificationToken': _b.getAntiForgeryToken(),
                            'Content-Type': 'application/json'
                        }
                    });
                    if (response.status === 200) {
                        //
                        messageDiv.textContent = '投稿が成功しました！';
                        if (parseInt(id) === 0) {
                            form.reset();
                        }
                    }
                    else {
                        messageDiv.textContent = '投稿に失敗しました。';
                    }
                }
                catch (error) {
                    if (error.response && error.response.data) {
                        messageDiv.textContent = 'バリデーションエラー: ' + JSON.stringify(error.response.data);
                    }
                    else {
                        messageDiv.textContent = '通信エラーが発生しました。';
                    }
                }
            }));
        }
    };
    postCreate.getAntiForgeryToken = () => {
        const tokenElement = document.querySelector('input[name="__RequestVerificationToken"]');
        return tokenElement ? tokenElement.value : '';
    };
    pt.postCreate = postCreate;
})(pt || (pt = {}));
//# sourceMappingURL=post.js.map