# 複数のウィンドウに対応する (チュートリアル)

EmEditor では複数のウィンドウを開くことができ、すべてのウィンドウが同じ 1 つの DLL を使用します。 {{win}}

## ウィンドウごとのデータ

フレームワークは、ウィンドウごとにクラスのオブジェクトを 1 つ作成し、ウィンドウが閉じられると削除します。ウィンドウごとのデータは、クラスの中に置いてください。

```cpp
class CMyFrame : public CETLFrame<CMyFrame>
{
	// ...
	int m_nCount = 0;
};
```

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	m_nCount++;
	WCHAR sz[80];
	swprintf_s( sz, L"This window ran the plug-in %d times.", m_nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

回数は、ウィンドウごとに別々に数えられます。クラスの中では、`m_hWnd` がウィンドウ (フレーム) のハンドルです。ほとんどの関数で、`hwndView` の代わりに使用できます。

## すべてのウィンドウに共通のデータ

グローバル変数と静的変数は、プロセスのすべてのウィンドウで共有されます。プラグインを一度に 1 つのウィンドウでしか実行できない場合は、`_ALLOW_MULTIPLE_INSTANCES` に FALSE を設定してください。

## オブジェクトを取得する

ウィンドウ プロシージャやダイアログ プロシージャでわかるのは、ウィンドウ ハンドルだけです。フレームワークの次の関数を使用すると、オブジェクトを取得できます。

```cpp
CMyFrame* pFrame = static_cast<CMyFrame*>( GetFrame( hwnd ) );
```

`GetFrame` は、ビュー、バー、ダイアログ ボックスなど、EmEditor のウィンドウに属するすべてのウィンドウで使用できます。ウィンドウが閉じられている途中では NULL を返す場合があるため、結果を確認してください。

## オブジェクトとプラグインの終了

ユーザーは、EmEditor の実行中にプラグインを削除したり、無効にしたりできます。`EVENT_CLOSE_FRAME` が発生したら、ウィンドウを閉じ、タイマーとスレッドを停止し、メモリを解放してください。DLL がアンロードされた後も何かが実行されていると、EmEditor が異常終了します。

## 関連項目

- [フレームワークの関数](../framework/index)
- [イベントに応答する (チュートリアル)](events)
- [設定を保存する (チュートリアル)](settings)
- [プラグイン リファレンスの用語](../terms)
