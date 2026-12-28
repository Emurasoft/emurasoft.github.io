# NewlineCode 속성 (Document 개체)

문서의 현재 개행 문자 코드를 검색합니다.

### \[JavaScript\]

```javascript
nNewlineCode = document.NewlineCode;
```

### \[VBScript\]

```vbscript
nNewlineCode = document.NewlineCode
```

## 매개 변수

`nNewlineCode`

다음 값 중 하나를 반환합니다.

|     |     |
| --- | --- |
| eeCrAndLf | CR+LF |
| eeCrOnly | CR만 |
| eeLfOnly | LF만 |
| eeNewlineMixed | 혼합 |

## 예시

### \[JavaScript\]

다음 예시는 문서에 서로 다른 개행 문자가 섞여 있으면 메시지를 표시합니다.

```javascript
if( document.NewlineCode == eeNewlineMixed ) {
	alert( "Different newline characters" );
}
```

## 버전

EmEditor Professional 버전 17.6 이상에서 지원됩니다.
