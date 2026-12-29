# マクロをほかの人と共有する (チュートリアル)

マクロはテキスト ファイルなので、ほかの人に送ったり、別の PC にコピーしたりできます。マクロを実行するには、受け取った人にも EmEditor Professional が必要です。

## 共有する前に

- **エンジンを指定します。** 既定のエンジンは、PC によって異なる場合があります。マクロの先頭に `#language = "V8"` または `#language = "JScript"` と書きます。[JScript と V8 (特長)](../features/engines)を参照してください。
- **必要なファイルをすべて含めます。** [`#include`](../directive/include) と [`#icon`](../directive/icon) で指定したファイルも送ります。マクロでフォルダーを付けずにファイル名だけを指定している場合は、これらのファイルをマクロと同じフォルダーに置いてください。
- **自分の PC のパスを書かないようにします。** `C:\\Users\\...` は、PC によって異なります。次のマクロは、マクロと同じフォルダーにあるファイルを開きます。

```javascript
strFolder = ScriptFullName.substr( 0, ScriptFullName.length - ScriptName.length );
editor.OpenFile( strFolder + "list.txt", 0, eeOpenAllowNewWindow );
```

- **バージョンを確認します。** 新しいメソッドは、古いバージョンにはありません。次のマクロは、EmEditor のバージョンが古い場合に終了します。

```javascript
n = parseFloat( editor.Version );
if( n < 25 ) {
	alert( "このマクロには EmEditor 25 以上が必要です。" );
	Quit();
}
```

- **Unicode サイン (BOM) 付きの UTF-8 で保存します。** マクロに日本語など、ASCII 以外の文字が含まれている場合に必要です。
- **秘密の情報を削除します。** パスワードや API キーをマクロに残さないでください。
- **マクロの機能を書きます。** マクロの先頭にコメントがあると、何が変更されるのかがほかの人にもわかります。

```javascript
// すべての行の行末の空白を削除します。現在の文書を変更します。
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

## ほかの人が作成したマクロを使用するには

マクロは、ファイルを読み取ったり、変更したり、削除したりできます。そのため、実行する前に内容を確認し、信頼できるマクロだけを実行してください。その後、[マクロ ファイルを実行するには](../../howto/macro/macro_run)の手順に従います。

## Windows と Mac の両方で使用するには

多くのマクロは、Windows と Mac の両方で動作します。違いについては、[Mac のマクロ](../../howto/mac/mac_macros)を参照してください。

## 関連項目

- [複数のマクロで同じコードを使用する (チュートリアル)](tutorial_include)
- [マクロのツール バー ボタンを作成する (チュートリアル)](tutorial_toolbar)
