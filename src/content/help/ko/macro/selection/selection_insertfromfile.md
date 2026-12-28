# InsertFromFile 메서드 (Selection 개체)

지정한 파일의 내용을 커서 위치에 삽입합니다.

### \[JavaScript\]

```javascript
document.selection.InsertFromFile( strFileName, nEncoding, nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertFromFile strFileName, nEncoding, nFlags
```

## 매개 변수

`strFileName`

열 파일의 전체 경로와 이름을 지정합니다.

`nEncoding`

[인코딩 상수](../const/const_encoding)에서 선택하거나 Windows 운영 체제에서 사용되는 코드 페이지를 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeOpenDetectUnicode | 유니코드 서명(BOM)을 감지합니다. |
| eeOpenDetectUTF8 | UTF-8을 감지합니다. |
| eeOpenDetectCharset | HTML/XML 문자 집합을 감지합니다. |
| eeOpenDetectAll | 모든 인코딩을 감지합니다. |

## 예시

### \[JavaScript\]

다음 예시는 커서 위치에 파일의 텍스트를 삽입합니다.

```javascript
document.selection.InsertFromFile( "C:\\Test\\file.txt", eeEncodingUTF8, 0 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
