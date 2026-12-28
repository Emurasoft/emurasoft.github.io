# 跳至另一個檔案中的某一行

如果某一行包含檔案名稱和行號，EmEditor 可以開啟該檔案並移至該行。這對於編譯器的錯誤訊息和[多檔尋找](../search/search_grep)的結果非常有用。

1. 將游標移到該行。
2. 在 **編輯** 功能表中選擇 [**跳躍至標籤**](../../cmd/edit/tag_jump)，或按 **F10**（Mac 上為 **⌃⌘J**）。

EmEditor 可以辨識下列格式：

```text
C:\Test\sample.txt(12):
C:\Test\sample.txt(12:5):
C:\Test\sample.txt:12:5: message
```

第二個數字是欄號。

在多檔尋找的結果和輸出列中，您也可以按兩下該行。

## 另請參閱

- [在多個檔案中尋找字串](../search/search_grep)
- [使用外部工具](../customize/tools_external)
