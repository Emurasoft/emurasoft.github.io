# Editor\_GetModified

現在アクティブな文書が更新されているかどうかのフラグを取得します。このインライン関数を使うか、または
[EE\_GET\_MODIFIED](../message/ee_get_modified) メッセージを直接送ることができます。

```cpp
BOOL Editor_GetModified( HWND hwnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

## 戻り値

更新されている場合は TRUE を、更新されていない場合は FALSE を返します。

## 例

次の例では、文書が変更されていて、ファイル名がある場合に、文書を保存します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_GetModified( hwndView ) )  return;
	if( Editor_Info( hwndView, EI_GET_UNTITLED, 0 ) )  return;
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
