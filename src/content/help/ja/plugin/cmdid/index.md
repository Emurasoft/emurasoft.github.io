# コマンド ID

EmEditor の各コマンドには、コマンド ID という番号があります。ヘッダー ファイル `plugin.h` では、それぞれの番号に定数が定義されています。定数の名前は、`EEID_` で始まります。

## プラグインでコマンド ID を使用する

- [Editor\_ExecCommand](../macro/editor_execcommand) は、コマンドを実行します。
- [Editor\_QueryStatus](../macro/editor_querystatus) は、コマンドを実行できるかどうかと、オンになっているかどうかを返します。

同じ機能のメッセージは、[EE\_EXEC\_COMMAND](../message/ee_exec_command) と [EE\_QUERY\_STATUS](../message/ee_query_status) です。例については、[コマンドとマクロを実行する (チュートリアル)](../tutorial/commands)を参照してください。

## マクロでコマンド ID を使用する

マクロでは、番号を使用します。たとえば、`editor.ExecuteCommandByID( 4099 );` は、\[上書き保存\] コマンドを実行します。[ExecuteCommandByID メソッド](../../macro/editor/editor_executecommandbyid)を参照してください。

## すべてのコマンド

すべてのコマンドの分類別の一覧は、[コマンド ID の一覧](list)にあります。[コマンド リファレンス](../../cmd/index)の各コマンドのページにも、ID が書かれています。

```{toctree}
:maxdepth: 1
list
```
