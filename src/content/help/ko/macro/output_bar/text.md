# Text 속성 (OutputBar 개체)

출력 모음의 전체 텍스트를 검색합니다.

### \[JavaScript\]

```javascript
str = OutputBar.Text;
```

### \[VBScript\]

```vbscript
str = OutputBar.Text
```

## 참고

출력 모음이 아직 만들어지지 않았으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 출력 모음의 내용을 새 문서에 복사합니다.

```javascript
str = OutputBar.Text;
editor.NewFile();
document.write( str );
```

## 버전

EmEditor Professional 버전 20.5 이상에서 지원됩니다.
