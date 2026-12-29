# Open 메서드 (WebBar 개체)

지정한 URL의 웹 사이트를 엽니다.

### \[JavaScript\]

```javascript
WebBar.Open( sURL );
```

### \[VBScript\]

```vbscript
WebBar.Open sURL
```

## 매개 변수

`sURL`

표시할 URL 문자열을 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 선택한 텍스트를 웹에서 검색합니다.

```javascript
WebBar.Open( "https://www.bing.com/search?q=" + encodeURIComponent( document.selection.Text ) );
```

## 버전

EmEditor Professional 버전 23.0 이상에서 지원됩니다.
