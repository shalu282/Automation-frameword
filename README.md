# Excel-Driven Playwright Test Framework

An Excel-driven Playwright automation framework with centralized selectors, suite-based execution, shared test data, and standardized output folders.

## Features

- Excel-based test case management
- Centralized selector repository
- Test suite grouping and filtering
- Shared test data with `$data.key` substitution
- Runtime value references with `$stored.key` and `$random.type`
- Playwright HTML and JUnit reporting
- Standardized `output/` artifact layout
- File verification and downloaded-file assertions
- Reusable login automation with cached `storageState`
- Framework-oriented source structure

## Project Structure

```text
src/
  framework/
    actions/
    config/
    data/
    reporting/
  tests/
config.json
examples/
docs/
output/
downloads/
playwright-auth/
config/
```

## Excel Structure

### `Test Steps`

Supported columns:

- `TestName` or `Test Case Name`
- `Description`
- `Tags`
- `Enable`
- `Action`
- `Element`
- `Value`
- `StepDescription`
- `SuiteName`

### `HTML Selectors`

- `ElementName`
- `Selector`
- `Description`

Backward-compatible aliases:

- `Selector Name`
- `Selector Value`

### `Test Suites`

- `SuiteName`
- `Description`
- `TestCases`
- `Priority`

### `Test Data`

- `Key`
- `Value`
- `Description`

## Available Actions

Implemented now:

- Navigation: `navigate`, `refresh`, `go back`, `go forward`
- Input: `type`, `clear`, `clear and type`, `select`, `select by label`, `select by value`, `select by index`, `upload file`
- Keyboard: `press key`, `hold key`, `release key`, `shortcut`, `type with delay`
- Mouse: `click`, `double click`, `right click`, `hover`, `hover and click`, `mouse move`
- Scroll: `scroll to`, `scroll to element`, `scroll by`, `scroll to position`
- Wait: `wait`, `wait for element`, `wait for element hidden`, `wait for navigation`, `wait for url`, `wait for load state`
- Assertions: `assert exists`, `assert not exists`, `assert visible`, `assert hidden`, `assert text`, `assert text contains`, `assert value`, `assert title`, `assert url`, `assert url contains`, `assert enabled`, `assert disabled`, `assert data count`
- Runtime storage: `store count`, `store text`
- Visual testing: `capture baseline`, `compare visual`
- Performance: `start performance`, `capture metrics`, `assert performance`
- File actions: `download file`, `ftp connect`, `sftp connect`, `disconnect file`, `verify file exists`, `verify file size`, `verify file extension`, `verify file modified`, `verify file hash`, `verify file exist by name`, `store file content`, `verify file content`
- Utility: `screenshot`

Framework-aligned extensions documented for later implementation:

- API actions
- SSH actions
- visual comparison actions
- performance capture/assertion actions
- custom composite actions

## Output Folders

- `output/playwright-report/`
- `output/results/`
- `output/reports/`
- `output/visual-baseline/`
- `output/visual-diff/`
- `downloads/`

See [docs/OUTPUT-FOLDERS.md](/d:/D2B/docs/OUTPUT-FOLDERS.md) for details.
See [docs/FILE-ACTIONS.md](/d:/D2B/docs/FILE-ACTIONS.md) for file verification flows.
See [docs/LOGIN-CONFIG.md](/d:/D2B/docs/LOGIN-CONFIG.md) for login automation flows.

## Commands

- `npm test`
- `npm run test:headed`
- `npm run test:parallel`
- `npm run test:junit`
- `npm run sample:excel`
- `npm run build`

## Current Scope

This repo now matches the framework structure from your images at the architecture and documentation level, and the runtime supports the core Excel-driven execution flow. Advanced modules like SSH, API orchestration, visual diff assertions, and performance analytics are scaffolded by design but not fully implemented yet.
