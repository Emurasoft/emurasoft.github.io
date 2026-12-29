# 多数の変更をまとめる、元に戻す (チュートリアル)

プラグインが多数の変更を行った場合でも、ユーザーは 1 回の「元に戻す」で元の状態に戻ることを期待します。このページでは、変更を 1 つにまとめる方法と、変更を速くする方法を説明します。 {{win}}

## 変更をまとめる

`EI_COMBINE_HISTORY` を有効にすると、無効にするまでのすべての変更が 1 つにまとめられます。`Editor_Redraw` は、文字列の描画を停止します。関数が途中で終了する場合も含めて、最後に必ず両方を元の状態に戻す必要があります。次の小さなクラスは、これをデストラクターで行います。

次の例では、すべての行に番号を付けます。「元に戻す」を 1 回実行すると、すべての番号が削除されます。

```cpp
// オブジェクトが破棄されるまで、すべての変更を 1 回で元に戻せるようにまとめ、描画を停止する。
class CBatchEdit
{
	HWND m_hwnd;
	BOOL m_bRedraw;

public:
	explicit CBatchEdit( HWND hwndView ) : m_hwnd( hwndView ), m_bRedraw( Editor_GetRedraw( hwndView ) )
	{
		Editor_Redraw( m_hwnd, FALSE );
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, TRUE );
	}
	~CBatchEdit()
	{
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, FALSE );
		Editor_Redraw( m_hwnd, m_bRedraw );
	}
	CBatchEdit( const CBatchEdit& ) = delete;
	CBatchEdit& operator=( const CBatchEdit& ) = delete;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CBatchEdit batch( hwndView );
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
		Editor_InsertW( hwndView, std::to_wstring( y + 1 ).c_str() );
		Editor_InsertW( hwndView, L". " );
	}
}
```

ループは、最後の行から始めます。こうすると、変更を行っても、まだ処理していない行の位置は変わりません。これは、行を挿入したり削除したりする場合に重要です。

[`Editor_FindReplace`](../macro/editor_findreplace) による 1 回の置換は、もともと 1 回で元に戻すことができ、ループよりもはるかに高速です。検索で表せる変更には、この関数を使用してください。

## 元に戻す、やり直す

プラグインでは、ほかのコマンドと同じように、「元に戻す」と「やり直し」を実行できます。

次の例では、単語を挿入し、ユーザーが希望する場合は元に戻して削除します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Draft ", true );
	if( MessageBoxW( hwndView, L"Remove the inserted text?", L"My Plug-in", MB_YESNO ) == IDYES ){
		Editor_ExecCommand( hwndView, EEID_EDIT_UNDO );
	}
}
```

## 元に戻す必要がない文字列

プラグインの出力を表示するだけの文書では、「元に戻す」や「変更を保存しますか?」という確認は役に立ちません。次の例では、そのような文字列を書き込みます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, L"The log is empty.", true );
	Editor_EmptyUndoBuffer( hwndView );   // ユーザーはこの変更を元に戻せない
	Editor_SetModified( hwndView, bModified );
}
```

`Editor_EmptyUndoBuffer` を呼び出すと、ユーザーがそれまでに行った変更も元に戻せなくなります。ユーザー自身の文書では使用しないでください。

## 関連項目

- [文字列を取得、変更する (チュートリアル)](text)
- [各行を処理する (チュートリアル)](lines)
- [Editor\_Redraw](../macro/editor_redraw)
- [Editor\_EmptyUndoBuffer](../macro/editor_emptyundobuffer)
- [プラグインを高速化する (チュートリアル)](speed)
