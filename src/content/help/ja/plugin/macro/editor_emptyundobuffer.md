# Editor\_EmptyUndoBuffer

元に戻す、やり直しのバッファーを空にします。このインライン関数を使うか、または
[EE\_EMPTY\_UNDO\_BUFFER](../message/ee_empty_undo_buffer)
メッセージを直接送ることができます。

```cpp
void Editor_EmptyUndoBuffer( HWND hwnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、新しい文書に文字列を入力し、「元に戻す」を実行しても、その文字列が消えないようにします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Minutes of the meeting\r\n\r\nDate:\r\nPeople:\r\n" );
	Editor_EmptyUndoBuffer( hwndView );
	Editor_SetModified( hwndView, FALSE );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
