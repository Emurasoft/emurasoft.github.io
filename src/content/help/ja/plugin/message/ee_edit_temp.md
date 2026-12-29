# EE\_EDIT\_TEMP

一時テキストを新規文書として開くか、アクティブにするか、保存するか、または閉じます。このメッセージを直接送るか、または  [Editor\_ActivateTemp](../macro/editor_activatetemp)、 [Editor\_CloseTemp](../macro/editor_closetemp)、 [Editor\_EditTemp](../macro/editor_edittemp)、または
[Editor\_SaveTemp](../macro/editor_savetemp) インライン関数を使うことができます。

```cpp
EE_EDIT_TEMP
wParam = 0;
lParam = (LPARAM) (TEMP_INFO*) pTI;
```

## パラメーター

`pTI`

[TEMP\_INFO](../structure/temp_info) 構造体へのポインターを指定します。

## 戻り値

戻り値は、新規文書の ID になります。失敗した場合、または TEMP\_INFO\_NO\_ID を指定した場合は 0 を返します。ただし、一時テキストを閉じる場合は、戻り値は利用されません。

## バージョン

Version 9.00 以上で利用できます。
