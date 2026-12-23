# SoulChat Studio - GitHub Secret Gist 雲端同步設定教學

本教學說明如何透過 **GitHub Secret Gist** 在電腦、手機與不同瀏覽器之間，免費且安全地同步你的 **API 接口、角色卡、對話紀錄與外觀配色**。

---

## 第一階段：取得 GitHub 鑰匙與空間（只需做一次）

### 步驟 1：建立一個不公開的 Secret Gist
1. 登入 GitHub，前往 [https://gist.github.com](https://gist.github.com)。
2. 在 **Filename including extension** 欄位填入 `README.md`。
3. 在下方內容區隨便輸入一個字（例如 `init`）。
4. 點擊右下角建立按鈕旁的下拉箭頭，**務必選擇 `Create secret gist`**（不公開，避免 API Key 外洩），再按下建立。
5. **驗證與取得 ID：** 建立完成後，看瀏覽器網址列 `https://gist.github.com/你的帳號/這串英文數字`，把**最後那串英文數字**複製下來，這就是你的 **Secret Gist ID**。

### 步驟 2：產生只有 Gist 權限的 Token
1. 點擊 GitHub 右上角頭像 → **Settings**。
2. 左側選單滑到最底下，點選 **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**。
3. **Token name** 隨便取（例如 `soulchat-sync`），**Expiration** 選擇你想要的有效期限。
4. **Repository access** 保持預設不用改。
5. 滑到下方 **Permissions** → **Account permissions** → **Gists**，將權限改成 **`Read and write`**。
6. 點擊最下方的 **`Generate token`**。
7. **驗證與保存：** 畫面上會出現一組 `github_pat_...` 開頭的字串，請**立刻複製並妥善保存**（重新整理頁面後就不會再顯示）。

---

## 第二階段：在網頁裡設定與同步

### 步驟 3：電腦端首次連線並上傳
1. 打開你的 SoulChat Studio 網址：`https://rinviolette.github.io/airpchat/`
2. 點擊右上角的 **「雲端同步」**（或左下角雲朵狀態列）。
3. 貼上剛才複製的 **GitHub Personal Access Token** 與 **Secret Gist ID**，按一下 **「儲存設定」**。
4. 勾選要同步的項目（預設全勾：API 接口、角色卡、對話紀錄、外觀配色），點擊 **「上傳至雲端」**。
5. **驗證：** 左下角狀態燈號會變成藍色「已連線」，並跳出綠色提示 `已成功上傳：API 接口、角色卡、對話紀錄、外觀配色`。

### 步驟 4：手機端／其他裝置下載還原
1. 在手機瀏覽器或其他電腦打開同一個網址：`https://rinviolette.github.io/airpchat/`
2. 一樣點開 **「雲端同步」**，貼上**同一組 Token 與 Gist ID**，按 **「儲存設定」**。
3. 點擊 **「從雲端下載」**。
4. **驗證：** 跳出綠色提示「下載完成」，電腦上的所有設定、角色卡、對話紀錄與配色就會全部同步到新裝置上了。

---

## 日常使用口訣

* **換裝置前：** 先按 **「上傳至雲端」**。
* **開新裝置後：** 先按 **「從雲端下載」**。

> **安全提醒：** Secret Gist 內含你的 API Key 明文，請務必確保建立時選擇的是 **Secret Gist**，且不要將你的 Token 或 Gist ID 分享給他人。