# 열려 있는 모든 문서 처리 (튜토리얼)

[`Documents` 컬렉션](../documents/index)에는 현재 탭 그룹의 모든 문서가 들어 있습니다. 다음 매크로는 각 문서에서 문자열을 바꿉니다.

```javascript
nCount = 0;
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	docs.Item( i ).Activate();
	nCount += document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
}
alert( nCount + "개의 문자열을 바꾸었습니다." );
```

[`Activate` 메서드](../document/document_activate)는 문서를 표시합니다. 이 메서드를 실행한 후에는 `document`가 이 문서를 가리킵니다.

간단한 찾기나 바꾸기에는 루프가 필요하지 않습니다. `eeFindReplaceOpenDoc` 플래그를 지정하면 그룹의 모든 문서에 적용됩니다.

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase | eeFindReplaceOpenDoc );
```

## 모든 문서를 하나로 합치려면

```javascript
list = [];
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	list.push( docs.Item( i ).Text );
}
editor.NewFile();
document.write( list.join( "\r\n" ) );
```

## 루프를 쓰지 않으려면

[**임시 옵션으로 실행** 명령](../../cmd/macros/macro_run_options)을 사용하면 열려 있는 각 문서나 추가한 파일에 대해 어떤 매크로든지 실행할 수 있습니다.
