# Encoding 속성 (Document 개체)

열린 파일의 현재 인코딩을 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
nEncoding = document.Encoding;
document.Encoding = nEncoding;
```

### \[VBScript\]

```vbscript
nEncoding = document.Encoding
document.Encoding = nEncoding
```

## 매개 변수

`nEncoding`

[**인코딩 상수**](../const/const_encoding)에서 선택하거나
Windows 운영 체제에서 사용되는 코드 페이지를 지정합니다. 일본어 (자동 선택)와 같은 자동 감지 인코딩은 설정할 수 없습니다.

## 예시

### \[JavaScript\]

다음 예시는 인코딩을 서명(BOM)이 있는 UTF-8로 변경하고 문서를 저장합니다.

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = true;
document.Save( document.FullName );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
