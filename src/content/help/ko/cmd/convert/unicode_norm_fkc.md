# 유니코드 정규화 형식 KC(호환 합성) 명령

## 요약

선택한 문자열에 유니코드 정규화 형식 KC(호환 합성)를 적용합니다.

## 설명

"[Unicode Standard Annex #15 Unicode Normalization Forms](https://unicode.org/reports/tr15/)"에 정의된 유니코드 정규화 형식 KC(호환 결합)를 선택한 문자열에 적용합니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **인코드/디코드** \> **유니코드 정규화 형식 KC(호환 합성)**
- [모든 명령](../tools/all_commands): **변환** \> **인코드/디코드** \> **유니코드 정규화 형식 KC(호환 합성)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_UNICODE_NORM_FKC (4055)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4055);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4055
```
