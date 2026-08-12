/// <reference path="../typings/axios/index.d.ts" />

declare const axios: any;

interface Post {
    Id: number;
    Author: string;
    Message: string;
}


window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('CreateForm')) {
        pt.postCreate.init();
    } else {
        pt.postIndex.init();
    }

})

///
namespace pt { 

    export class postIndex {
        public static init = () : void => {

            const masterCheckbox = document.getElementById("checkAll") as HTMLInputElement;
            if (masterCheckbox) {
                const checkboxes = document.querySelectorAll<HTMLInputElement>(`input[name="selectedIds"]`);
                masterCheckbox?.addEventListener("change", () => {
                    checkboxes.forEach(cb => cb.checked = masterCheckbox.checked);
                });
            }

            const buttonDelete = document.getElementById("buttonDelete") as HTMLButtonElement;
            if (buttonDelete) {
                buttonDelete.addEventListener("click", (e) => {
                    if (!confirm("削除してよろしいですか？。")) {
                        e.preventDefault();
                    }
                });
            }

            const buttonSearch = document.getElementById("btnSearch") as HTMLButtonElement;
            if (buttonSearch) {
                buttonSearch.addEventListener("click", async (e) => {
                    const keyword = (document.getElementById('searchKeyword') as HTMLInputElement).value;
                    const response = await axios.get('/Board/Post/Search', {
                        params: { keyword: keyword }
                    });

                    (document.getElementById("searchResult") as HTMLElement).innerHTML = response.data;

                    pt.postIndex.init();
                });
            }
        }
    }
    export class postCreate {
        public static init = (): void =>  {
            const form = document.getElementById('CreateForm') as HTMLFormElement;
            const messageDiv = document.getElementById('message') as HTMLDivElement;

            if (form) {
                form.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const authorInput = (document.getElementById('Author') as HTMLInputElement).value;
                    const messageInput = (document.getElementById('Message') as HTMLInputElement).value;
                    const id = (document.getElementById('Id') as HTMLInputElement).value;

                    const postData: Post = {
                        Id: id ? parseInt(id) : 0,
                        Author: authorInput,
                        Message: messageInput
                    };

                    try {
                        let url: string = form.getAttribute('action') ?? '/Board/Post/Create';
                        const response = await axios.post(url, postData, {
                            headers: {
                                'RequestVerificationToken': this.getAntiForgeryToken(),
                                'Content-Type': 'application/json'
                            }
                        });

                        if (response.status === 200) {
                            //
                            messageDiv.textContent = '投稿が成功しました！';

                            if (parseInt(id) === 0) {
                                form.reset();
                            }
                        } else {
                            messageDiv.textContent = '投稿に失敗しました。';
                        }
                    } catch (error : any) {
                        if (error.response && error.response.data) {
                            messageDiv.textContent = 'バリデーションエラー: ' + JSON.stringify(error.response.data);
                        } else {
                            messageDiv.textContent = '通信エラーが発生しました。';
                        }
                    }
                });
            }
        }

        private static getAntiForgeryToken = () : string => {
            const tokenElement = document.querySelector('input[name="__RequestVerificationToken"]') as HTMLInputElement;
            return tokenElement ? tokenElement.value : '';
        }
    }
}
