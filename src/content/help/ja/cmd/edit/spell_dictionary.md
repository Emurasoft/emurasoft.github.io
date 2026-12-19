# \[辞書\] コマンド

## 概要

スペル チェックにこの辞書を選択します (複数項目)。

## 説明

スペル チェックにこの辞書を選択します。Windows 版の EmEditor には、英語 (米国) の辞書が付属しています。追加の辞書は、[OpenOffice.org wiki](https://wiki.openoffice.org/wiki/Dictionaries) からダウンロードできます。

### 辞書を追加するには

辞書の `.dic` ファイルと `.aff` ファイルは、`de_DE.dic` と `de_DE.aff` のように、同じ名前である必要があります。コピー先は、EmEditor の版によって異なります。

- **旧インストーラー (MSI) 版とポータブル版**: EmEditor のフォルダーの中にある **Dictionaries** サブフォルダーにファイルをコピーします。旧インストーラー版では、通常 `%LOCALAPPDATA%\Programs\EmEditor\Dictionaries` です。
- **ストア版と MSIX 版**: インストール先フォルダーは Windows によって保護されているため、別のフォルダーを使用します。
  1. `C:\Dictionaries` などのフォルダーを作成し、ファイルをコピーします。フォルダーのパスには、半角の英数字のみを使用してください。
  2. EmEditor を終了し、レジストリ エディターを実行して、`HKEY_CURRENT_USER\Software\EmSoft\EmEditor v3\Common` を開きます。
  3. `DicFolder` という名前の文字列値を新規作成し、フォルダーのパスを指定します。
  4. EmEditor を再起動します。以後、EmEditor はこのフォルダーの辞書のみを使用します。付属の辞書に戻すには、`DicFolder` の値を削除してください。

## 実行方法

- 既定のメニュー: \[編集\] \- \[スペル チェック\] \- \[辞書\] \- (辞書)
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[スペル チェック\] \- \[辞書\] \- (辞書)
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
From EEID_SELECT_DICTIONARY through EEID_SELECT_DICTIONARY + 255 (from 22016 through 22016 + 255)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22016 + i);  // i は 0 から 255 までの整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22016 + i  ' i は 0 から 255 までの整数
```
