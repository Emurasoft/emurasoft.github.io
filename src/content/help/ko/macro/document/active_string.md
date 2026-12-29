# ActiveString 속성 (Document 개체)

마우스 포인터가 놓여 있는 위치의 활성 문자열을 검색합니다.

### \[JavaScript\]

```javascript
document.ActiveString;
```

### \[VBScript\]

```vbscript
document.ActiveString
```

## 참고

이 속성은 링크와 같은 활성 문자열에 대해 EmEditor가 실행하는 매크로에서 사용합니다. 활성 문자열에 매크로를 할당하려면 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)를 사용합니다.

## 예시

### \[JavaScript\]

다음 예시는 활성 문자열의 길이를 도구 설명으로 표시합니다.

```javascript
str = document.ActiveString;
ShowTip( str.length + " characters", eeShowTipActiveString );
```

## 버전

EmEditor Professional 버전 16.9 이상에서 지원됩니다.
