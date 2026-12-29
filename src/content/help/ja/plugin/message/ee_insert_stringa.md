# EE\_INSERT\_STRINGA

カーソル位置にANSI文字列を挿入します。このメッセージを直接送るか、または
[Editor\_InsertStringA インライン関数](../macro/editor_insertstringa)、 [Editor\_InsertA インライン関数](../macro/editor_inserta)、または [Editor\_OverwriteA インライン関数](../macro/editor_overwritea) を使うことができます。

```cpp
EE_INSERT_STRINGA
wParam = nInsertType;
lParam = (LPARAM) (LPCSTR) szString;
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

`szString`

挿入する文字列を指定します。文字列は、文書のエンコードに対応する ANSI コード ページで Unicode に変換されます。エンコードが Unicode (UTF-8 を含む) の場合、または高速ビュー モードの場合は、システムの ANSI コード ページが使用されます。

## 戻り値

戻り値は S\_OK です。文書が書き換え禁止で、何も挿入されない場合も S\_OK を返します。高速ビュー モードでは、編集が有効でない場合は E\_NOTIMPL を、文字列を挿入できない場合はその他のエラー値を返します。

## バージョン

KEEP\_SOURCE\_RETURN\_TYPE と KEEP\_DEST\_RETURN\_TYPE は、EmEditor Version 7.00 以上で利用できます。
