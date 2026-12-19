# 在終端機中使用 emeditor 命令

EmEditor for Mac 隨附 `emeditor` 命令，可從終端機在 EmEditor 中開啟檔案。它接受與 Windows 上的 `EmEditor.exe` 相同的選項，這些選項在[使用命令列選項](../file/file_commandline)中說明。

## 設定命令

1. 請確認 EmEditor 位於 **應用程式** 資料夾中，並且您是從那裡開啟它的。
2. 選取 **EmEditor** 功能表上的 **安裝命令列工具**。
3. 按一下 **複製命令**，將命令貼到終端機中並執行。終端機會要求您輸入密碼。

此命令會在 `/usr/local/bin` 中建立一個指向 App 內 `emeditor` 命令的連結：

```text
sudo mkdir -p /usr/local/bin && sudo ln -sf '/Applications/EmEditor.app/Contents/Resources/bin/emeditor' /usr/local/bin/emeditor
```

如果 EmEditor 是從磁碟映像檔或從下載到的資料夾執行，**安裝命令列工具** 會要求您先將 EmEditor 移到 **應用程式** 資料夾。

## 使用命令

```text
emeditor [options] [file ...]
```

- 與在 Windows 上一樣，選項以 `/` 或 `-` 開頭：`emeditor /l 150 /cl 3 file.txt`。
- `emeditor -h` 會顯示選項。
- `--` 表示選項結束，這樣檔案名稱就可以用 `-` 開頭。
- 沒有指定檔案時，EmEditor 會移到最前面。
- 如果檔案不存在，命令會詢問是否要建立它。`/ncp` 會不經詢問直接建立。

### 範例

```text
emeditor file.txt
emeditor /l 150 file.txt
emeditor /r /cp 932 file.txt
emeditor /cmp old.txt new.txt
emeditor /csv TSV data.txt
emeditor /fast huge.log
emeditor /fi needle /fr ~/src/*.txt
emeditor /cps 65001 /slf /sa out.txt in.txt
```

## 可在 Mac 上使用的選項

用途 | 選項
--|--
開啟檔案 | `/l`, `/cl`, `/r`, `/rh`, `/cp`, `/c`, `/csv`, `/fast`, `/tail`, `/nr`, `/ncp`, `/ng`, `/pos`, `/fh`, `/ims`, `/rr`, `/eesln`
新文件、對話方塊 | `/n`, `/od`, `/i`, `/iq`, `/iqr`
關閉 | `/ca`, `/car`, `/sca`
比較 | `/cmp`
列印 | `/p`
轉換並儲存 | `/sa`, `/cps`, `/ss+`, `/ss-`, `/scrlf`, `/scr`, `/slf`
工作區 | `/ws`, `/wsf`, `/wss`, `/wsse`, `/wssf`, `/wssef`, `/clw`
多檔尋找、多檔取代 | `/fi`, `/fc`, `/fr`, `/x`, `/fw`, `/fd`, `/max`, `/fu`, `/fn`, `/fn2` 至 `/fn6`, `/uob`, `/gcf`, `/gib`, `/ffminmd`, `/ffmaxmd`, `/extla`, `/extlb`, `/extsep`, `/rw`, `/bk`, `/ko`
在已開啟的檔案中尋找和取代 | `/ff`, `/mc`, `/ri`, `/rw`, `/rc`, `/fw`, `/x`
MCP 伺服器 | `/mcp`

AI 應用程式使用 `/mcp` 啟動 EmEditor MCP 伺服器。這需要 EmEditor for Mac v26.5.1 或更新版本。請參見 [EmEditor MCP 伺服器](../mcp/index#mcp-command)。

## 與 Windows 的差異

- `/pos` 接受以主螢幕左上角為起點、以點為單位的值。
- `/p` 會在預設印表機上列印，不顯示列印面板。
- 第一次使用 `/fi` 或 `/fc` 搜尋某個資料夾時，EmEditor 會要求您選取該資料夾。請參見[Mac 上的檔案、資料夾與權限](mac_files_permissions)。
- 以下選項在 Mac 上沒有作用：`/mf`（執行巨集）、`/sp`（獨立處理程序）、`/act`、`/cd`、`/di`、`/layout`、`/hide`、`/ti`、`/eh`、`/ne`、`/fhf`、`/fzy`、`/xnr`，以及有關系統匣圖示、跳躍清單和註冊的選項（`/register`、`/regkey` 等）。
