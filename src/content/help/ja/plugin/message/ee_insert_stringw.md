# EE\_INSERT\_STRINGW

カーソル位置にUnicode文字列を挿入します。このメッセージを直接送るか、または
[Editor\_InsertStringW インライン関数](../macro/editor_insertstringw)、 [Editor\_InsertW インライン関数](../macro/editor_insertw)、 [Editor\_OverwriteW インライン関数](../macro/editor_overwritew) を使うことができます。

```cpp
EE_INSERT_STRINGW
wParam = nInsertType;
lParam = (LPARAM) (LPCWSTR) szString;
```

## パラメーター

`nInsertType`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| OVERWRITE\_PER\_PROP | 現在の挿入/上書きの状態に応じて、挿入または上書きします。 |
| OVERWRITE\_INSERT | 常に挿入し、既存の文字列に上書きしません。 |
| OVERWRITE\_OVERWRITE | カーソルの後ろの文字を、文字列の文字数と同じ数だけ上書きします。上書きするのは行末までです。テキストが選択されている場合は、先に選択範囲を削除してから、その後ろの文字を上書きします。箱型選択と複数選択の場合は、選択範囲を置き換えるだけです。 |
| KEEP\_SOURCE\_RETURN\_TYPE | szString パラメーターで指定されている改行コード (CR のみ、LF のみ、または CR+LF) を保持します。 |
| KEEP\_DEST\_RETURN\_TYPE | 挿入先のカーソル位置の改行コードを保持します。 |
| INSERT\_STRING\_BSTR | `szString` は BSTR です。長さは `SysStringLen` から取得されるため、文字列にヌル文字を含めることができます。Version 23.1 以上で利用できます。 |

`szString`

挿入する文字列を指定します。

## 戻り値

戻り値は S\_OK です。文書が書き換え禁止で、何も挿入されない場合も S\_OK を返します。高速ビュー モードでは、編集が有効でない場合は E\_NOTIMPL を、文字列を挿入できない場合はその他のエラー値を返します。INSERT\_STRING\_BSTR が指定され、文字列にヌル文字が含まれていて、文書がバイナリのエンコードで開かれていない場合は、何も挿入されず、戻り値は E\_NULL\_FOUND になります。

## バージョン

KEEP\_SOURCE\_RETURN\_TYPE と KEEP\_DEST\_RETURN\_TYPE は、EmEditor Version 7.00 以上で利用できます。
