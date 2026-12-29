# Version 속성 (Editor 개체)

EmEditor의 현재 버전을 나타내는 문자열을 검색합니다.

### \[JavaScript\]

```javascript
strVersion = editor.Version;
```

### \[VBScript\]

```vbscript
strVersion = editor.Version
```

## 참고

값은 "26.5.3"과 같은 문자열입니다. 숫자와 비교하려면 `parseInt( editor.Version, 10 )`을 사용하십시오.

## 예시

### \[JavaScript\]

다음 예시는 EmEditor의 버전이 26보다 낮으면 메시지를 표시합니다.

```javascript
if( parseInt( editor.Version, 10 ) < 26 ) {
	alert( "Please update EmEditor." );
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
