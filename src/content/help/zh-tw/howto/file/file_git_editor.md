# 將 EmEditor 用作 Git 的編輯器 {{win}}

執行 `git commit` 而不指定訊息時，Git 會開啟編輯器。您可以將這個編輯器設定為 EmEditor。

1. 開啟命令提示字元或 PowerShell，然後執行下列命令：

```shell
git config --global core.editor "emeditor -sp"
```

2. 若要進行測試，請在有變更可提交的存放庫中執行 `git commit`。
3. 在 EmEditor 中輸入訊息，儲存檔案，然後關閉 EmEditor。接著 Git 就會建立提交。

`-sp` 會以獨立的處理程序啟動 EmEditor，讓 Git 等待您關閉視窗。它必須是第一個選項。

## 如果 EmEditor 沒有啟動

這表示 EmEditor 不在 `PATH` 中。請改用完整路徑，例如：

```shell
git config --global core.editor "'C:/Program Files/EmEditor/EmEditor.exe' -sp"
```

## 另請參閱

- [將 EmEditor 用作 Claude Code 的編輯器](file_claude_editor)
- [使用提交清單外掛程式](../plugin/plugin_commit_list)
- [使用命令列選項](file_commandline)
