# 複数のマクロで同じコードを使用する (チュートリアル)

複数のマクロで同じ関数を使用する場合は、関数を 1 つのファイルに書き、各マクロにそのファイルを含めます。

次のファイルを `library.js` として保存します。

```javascript
function putQuotes( str ) {
	return "\"" + str + "\"";
}
```

次のマクロを、同じフォルダーに保存します。

```javascript
#include "library.js"
document.selection.Text = putQuotes( document.selection.Text );
```

[`#include` 指示子](../directive/include)は、マクロの先頭に書く必要があります。

インターネットで公開されている JavaScript ライブラリを含めることもできます。多くのライブラリには、V8 エンジンが必要です。

```javascript
#language = "V8"
#include "library.min.js"
```

`import` を使用するライブラリや、Node.js が必要なライブラリは動作しません。信頼できるライブラリだけを含めてください。

マクロとそのファイルをほかの人に送るには、[マクロをほかの人と共有する (チュートリアル)](tutorial_share)を参照してください。
