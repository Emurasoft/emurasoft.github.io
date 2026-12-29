# JavaScript または VBScript が利用可能 (特長)

EmEditor には、独自のマクロ言語はありません。マクロは JavaScript または VBScript で書くため、Web ページや Windows スクリプトの知識をそのまま生かせます。これらの言語を知らない場合は、[マクロを記録](../tutorial/tutorial_record)し、後で変更できます。

| | JavaScript | VBScript {{win}} |
| --- | --- | --- |
| 拡張子 | `.jsee` | `.vbee` |
| Windows | ○ | ○ (Microsoft が VBScript を削除するまで) |
| Mac | ○ | × |

新しいマクロには、JavaScript をお勧めします。VBScript は Microsoft により非推奨とされ、将来の Windows から削除される予定です。既存のマクロを書き換える方法については、[VBScript のマクロを JavaScript に書き換える (チュートリアル)](../tutorial/tutorial_vbscript)を参照してください。

Windows では、JavaScript のマクロを 2 つのエンジンのどちらかで実行できます。[JScript と V8 (特長)](engines)を参照してください。
