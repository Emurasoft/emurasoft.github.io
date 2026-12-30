# GET\_LINE\_INFO

[Editor\_GetLineA](../macro/editor_getlinea),
[Editor\_GetLineW](../macro/editor_getlinew) インライン関数 ( [EE\_GET\_LINEA](../message/ee_get_linea),
[EE\_GET\_LINEW](../message/ee_get_linew) メッセージ) で使用します。

```cpp
typedef struct _GET_LINE_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	BYTE byteCrLf;
	HEEDOC hDoc;
} GET_LINE_INFO;
```

## フィールド

`cch`

テキストを取得するバッファーのサイズを、終端 Null 文字を含めて指定します。サイズの単位は、 [Editor\_GetLineA](../macro/editor_getlinea) インライン関数 ( [EE\_GET\_LINEA](../message/ee_get_linea) メッセージ) ではバイト、 [Editor\_GetLineW](../macro/editor_getlinew) インライン関数 ( [EE\_GET\_LINEW](../message/ee_get_linew) メッセージ) では文字です。0 を指定すると、バッファーに必要なサイズを同じ単位で返します。

`flags`

下位ワードは、次のフラグの組み合わせを指定します。

| 定数 | 説明 |
| --- | --- |
| FLAG\_LOGICAL | `yLine` フィールドを論理座標で指定します。 |
| FLAG\_WITH\_CRLF | 行の改行コードを結果のテキストに追加します。Version 26.5.3 以前では、FLAG\_LOGICAL を指定しない場合、文書の最後の行にも CR+LF が追加されます。 |
| FLAG\_GET\_CRLF\_BYTE | byteCrLf フィールドに改行コードを示すフラグを入れるように指示します。FLAG\_LOGICAL と共に指定する必要があります。Version 10.00 以上で利用できます。 |

上位ワードは、操作対象のドキュメントのタブのインデックスを指定します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、アクティブなドキュメントが操作対象になります。 `flags` の上位ワードには、1 を基底とするインデックスを指定します。 `flags` の上位ワードに 0 を指定すると、現在アクティブなドキュメントが操作対象になります。上位ワードに USE\_HDOC が指定されている場合、 `hDoc` フィールドが対象となるドキュメントへのハンドルを指定します。

`yLine`

取得したいテキストの行番号を指定します。最初の行は 0 です。存在する行を指定する必要があります。先に [Editor\_GetLines](../macro/editor_getlines) の戻り値と比較してください。行が存在しないことを戻り値から判断できない場合があります。

`byteCrLf`

指定する行の改行コードを示すフラグを取得します。このフィールドは、 `flags` フィールドに FLAG\_LOGICAL と FLAG\_GET\_CRLF\_BYTE の両方を指定した場合にのみ使用されます。次のいずれかの値になります。

| 定数 | 説明 |
| --- | --- |
| 0 | CR+LF またはファイルの最後。 |
| FLAG\_CR\_ONLY | CR のみ。 |
| FLAG\_LF\_ONLY | LF のみ。 |
| FLAG\_COL\_CONT | 改行文字はありません。次の行に続く非常に長い行です。Version 20.5 以上で利用できます。 |

`hDoc`

対象となるドキュメントへのハンドルを指定します。このフィールドは、 `flags` フィールドの上位ワードに USE\_HDOC が指定されている場合のみ使用されます。
