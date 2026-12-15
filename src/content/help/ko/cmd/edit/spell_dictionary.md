# 사전 명령

## 요약

맞춤법 검사에 사용할 이 사전을 선택합니다 (여러 항목).

## 설명

맞춤법 검사에 사용할 이 사전을 선택합니다. EmEditor 설치 프로그램에는 미국 영어 사전이 포함되어 있습니다. 추가 사전은 **[OpenOffice.org wiki](https://wiki.openoffice.org/wiki/Dictionaries)**에서 다운로드할 수 있습니다. 사전을 추가하려면 `*.dic` 및 `*.aff` 파일을 EmEditor 설치 폴더(보통 C:\\Program Files\\EmEditor\\Dictionaries)의 **Dictionaries** 하위 폴더에 복사하십시오.

## 실행하는 방법

- 기본 메뉴: **편집** \> **맞춤법** \> **사전** \> **(사전)**
- [모든 명령](../tools/all_commands): **편집** \> **맞춤법** \> **사전** \> **(사전)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_SELECT_DICTIONARY through EEID_SELECT_DICTIONARY + 255 (from 22016 through 22016 + 255)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22016 + i);  // i is an integer from 0 through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22016 + i  ' i is an integer from 0 through 255
```
