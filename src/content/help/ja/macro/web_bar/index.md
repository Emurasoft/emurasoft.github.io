# WebBar オブジェクト

このオブジェクトは、EmEditor の Webブラウザーを表します。使用するには、`WebBar` と書きます。V8 のマクロでは、`onLoad` 関数と `web` オブジェクトを使用して、ページの内容を取得することもできます。[Web ページの内容を取得する (チュートリアル)](../tutorial/tutorial_webpage)を参照してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`scrollX`](scrollx) | スクロール バーの水平方向の位置を返します。 |
| [`scrollY`](scrolly) | スクロール バーの垂直方向の位置を返します。 |
| [`Visible`](visible) | Webブラウザーの表示/非表示を切り替えます。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Open`](open) | 指定する URL のWebサイトを開きます。 |
| [`scrollBy`](scrollby) | スクロール バーを指定する差分だけ移動します。 |
| [`scrollTo`](scrollto) | スクロール バーを指定する位置に移動します。 |
| [`SetFocus`](set_focus) | Webブラウザーにキーボード フォーカスを設定します。 |

## 例

### \[JavaScript\]

```javascript
WebBar.Open( "https://www.emeditor.com/" );
WebBar.SetFocus();
```

### \[VBScript\]

```vbscript
WebBar.Open "https://www.emeditor.com/"
WebBar.SetFocus
```

## バージョン

EmEditor Professional Version 23.0 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
scrollx
scrolly
visible
open
scrollby
scrollto
set_focus
```
