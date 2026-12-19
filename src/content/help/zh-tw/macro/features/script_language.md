# 支援 JavaScript 或 VBScript (功能)

EmEditor 把 JavaScript 或 VBScript 作為它的巨集語言，所以對於熟悉 HTML 或 Windows 指令碼編寫的使用者，編寫巨集並不困難。對於不熟悉這些指令碼語言的使用者，EmEditor 也能讓您輕鬆地編輯巨集。EmEditor 能錄製鍵盤動作，並把它儲存到一個能隨時加載的巨集檔案中。透過 JavaScript 或 VBScript，您還能輕鬆地檢查代碼出錯的部分。例如，在 JavaScript 中，您能用下列語句來排查錯誤:

try { ... } catch(e) { ... }

當存在一個錯誤，例如無法開啟檔案，try-catch 語句會允許指令碼繼續執行，而不是強制終止它。

建議用 JavaScript 編寫新的巨集。Microsoft 已淘汰 VBScript，並計劃在將來的 Windows 版本中將其移除。此外，VBScript 巨集不能在 Mac 上執行。
