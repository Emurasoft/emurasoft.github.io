# EE\_GET\_SEL\_TYPE

選択状態の種類を取得します。このメッセージを直接送るか、または [Editor\_GetSelType インライン関数](../macro/editor_getseltype)、または [Editor\_GetSelTypeEx インライン関数](../macro/editor_getseltypeex) を使うことができます。

```cpp
EE_GET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM)0;
```

## パラメーター

`bNeedAlways`

TRUE の場合は、選択されていなくても、選択状態の種類を返します。FALSE の場合は、選択されていない場合は、選択状態を返さず SEL\_TYPE\_NONE を返します。このパラメーターが TRUE の場合、SEL\_TYPE\_NONE は返されません。何も選択されていない場合、種類は通常 SEL\_TYPE\_CHAR になります。テキストが選択されているかどうかを知るには、SEL\_TYPE\_SELECTED を調べてください。

## 戻り値

次の値の組み合わせになります。SEL\_TYPE\_NONE、SEL\_TYPE\_CHAR、SEL\_TYPE\_LINE および SEL\_TYPE\_BOX
が同時に返されることはありません。SEL\_TYPE\_KEYBOARD、SEL\_TYPE\_KEEP、SEL\_TYPE\_MULTI、および SEL\_TYPE\_SELECTED は、他の値と組み合わされることがあります。これらの値を除いた種類を取得するには、`(nSelType & SEL_TYPE_MASK)` を使用します。bNeedAlways が TRUE の場合は、選択状態だと SEL\_TYPE\_SELECTED の論理和が返されます。bNeedAlways が FALSE の場合、SEL\_TYPE\_SELECTED は使用されません。

セル選択モードでは、セルを編集していない間、選択されているセルは戻り値に反映されず、種類は何も選択されていない場合と同じになります。選択されているセルを取得するには、POS\_CELL\_LOGICAL を指定して [Editor\_GetSelStart](../macro/editor_getselstart) と [Editor\_GetSelEnd](../macro/editor_getselend) を使用してください。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_NONE | 選択されていません (bNeedAlways = FALSE の場合) |
| SEL\_TYPE\_CHAR | 文字単位で通常に選択されています |
| SEL\_TYPE\_LINE | 行単位で選択されています |
| SEL\_TYPE\_BOX | 箱型選択されています |
| SEL\_TYPE\_KEYBOARD | キーボードで選択されています |
| SEL\_TYPE\_KEEP | カーソルを移動しても選択が保持されます |
| SEL\_TYPE\_MULTI | 複数選択が利用可能です |
| SEL\_TYPE\_SELECTED | 選択されています (bNeedAlways = TRUE の場合) |

## バージョン

Version 3.00 以上で利用できます。ただし、bNeedAlways は、Version 5.00 以上で利用できます。Version 5.00 未満では、bNeedAlways は常に FALSE とみなされます。
