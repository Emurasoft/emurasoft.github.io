# 문서 비교 (튜토리얼)

[`Compare` 메서드](../editor/compare)는 열려 있는 두 문서를 비교합니다. 탭을 사용하도록 설정되어 있어야 합니다. `":1"`은 그룹의 첫 번째 문서이고 `":2"`는 두 번째 문서입니다.

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "두 문서가 같습니다." );
}
```

두 문서가 다르면 EmEditor는 문서를 나란히 표시하고 차이를 색으로 표시합니다. `"old.txt"`와 같이 문서의 이름을 쓸 수도 있습니다. `eeCompareQuiet`를 지정하면 EmEditor가 자체 메시지를 표시하지 않습니다.

## 두 파일을 비교하려면

다음 매크로는 두 파일을 열고 비교합니다. 줄 끝의 공백은 무시합니다.

```javascript
editor.OpenFile( "C:\\Test\\old.txt", 0, eeOpenAllowNewWindow );
editor.OpenFile( "C:\\Test\\new.txt", 0, eeOpenAllowNewWindow );
editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeIgnoreTrailingSpaces, "C:\\Test\\old.txt", "C:\\Test\\new.txt" );
```

무시하도록 지정한 부분만 다르면 `Compare`는 `eeMatched` 대신 `eeMatchedIgnored`를 반환합니다.

## 두 문서가 같은지만 확인하려면

`eeCompareQuick`을 지정하면 EmEditor가 차이를 표시하지 않습니다.

```javascript
n = editor.Compare( eeCompareQuick | eeCompareQuiet, ":1", ":2" );
alert( n == eeMatched ? "같음" : "다름" );
```

## 보고서를 저장하려면

다음 매크로는 서로 다른 줄만 저장한 다음 비교를 종료합니다.

```javascript
editor.Compare( eeCompareQuality3 | eeCompareGenerateReport | eeCompareReportDiffOnly | eeCompareResetAfter, ":1", ":2", "C:\\Test\\report.txt" );
```

## 비교를 종료하려면

```javascript
editor.Compare( eeCompareReset, ":1", ":2" );
```

## 참조

- [두 문서를 비교하려면](../../howto/edit/edit_compare)
- [열려 있는 모든 문서 처리 (튜토리얼)](tutorial_documents)
