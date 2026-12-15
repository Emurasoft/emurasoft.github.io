# Windows Script Host (功能)

EmEditor 使用與 Windows Script Host (WSH) 相同的指令碼引擎（JScript 和 VBScript）執行巨集，因此您可以使用各種 Windows 元件物件模型 (COM) 對象。例如，您可以用 RegExp 對象來執行規則運算式搜尋，用 FileSystemObject 對象來操作檔案，用 WshShell 對象來建立捷徑或操作 Windows 登錄，或者用 WshNetwork 對象來使用網路功能。另外，您還可以建立並執行使用支援自動化的外部程式（例如 Word 和 Excel）的巨集，複製 EmEditor 中建立的文檔，貼到外部程式中並列印。

## 注意

- 巨集由 EmEditor 自身執行，因此不能使用 Windows Script Host 的 WScript 對象。
- V8 不支援 ActiveXObject，因此用 V8 引擎執行的巨集不能使用 COM 對象。對於需要 COM 對象的巨集，請不要選擇 V8。
- 在 Mac 上，只能使用其中的少數對象。請參考 [Mac 上的巨集](../../howto/mac/mac_macros)。
