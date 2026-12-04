# InsertFromFile 메서드 (Selection 개체)

커서 위치에 지정된 파일의 내용을 삽입합니다.

## 

### \[JavaScript\]

```javascript
document.selection.InsertFromFile( strFileName, nEncoding, nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertFromFile strFileName, nEncoding, nFlags
strFileName
열 파일의 이름과 전체 경로를 지정합니다.
nEncoding
[인코딩 상수](../const/constencoding) 에서 선택하거나 Windows 운영 체제에서 사용되는 코드 페이지를 지정합니다.
nFlags
다음의 값들의 결합을 지정합니다:
|     |     |
| --- | --- |
| eeOpenAllowNewWindow | 현재 문서에 제목이 정해졌거나 수정된 경우에는 새로운 창에서 엽니다. |
| eeOpenDetectUnicode | 유니코드 서명(BOM)을 검색합니다. |
| eeOpenDetectUTF8 | UTF-8를 검색합니다. |
| eeOpenDetectCharset | HTML/XML 문자 집합을 검색합니다. |
| eeOpenDetectAll | 모든 인코딩을 검색합니다. |
```

## 버전

엠에디터 프로페셔널 버전 4.00 이상에서만 지원됩니다.
