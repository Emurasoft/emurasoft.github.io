# Editor\_SerialToLogical

シリアル位置を論理座標に変換します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。改行も数えます。CR+LF は 2 文字、CR のみまたは LF のみは 1 文字と数えます。このインライン関数を使うか、または [EE\_SERIAL\_TO\_LOGICAL メッセージ](../message/ee_serial_to_logical) を直接送ることができます。

```cpp
void Editor_SerialToLogical( HWND hwnd, UINT_PTR nSerial, POINT_PTR* pptLogical );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nSerial`

シリアル位置を指定します。テキストの終わりより後の位置を指定した場合、テキストの終わりの座標が返されます。

`pptLogical`

論理座標を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、文書の 100 番目の文字の後にある 10 文字を選択します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_SerialToLogical( hwndView, 100, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SerialToLogical( hwndView, 110, &pt );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
