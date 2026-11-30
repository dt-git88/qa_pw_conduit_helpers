import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';

let viewArticlePage;
let editArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);
  article = generateNewArticleData(1);

  await signUpUser(page, generateNewUserData());
  await createNewArticle(page, article);
});

test('Add the tag for the existing article with tags', async () => {
  const newTag = generateNewArticleData(1).tags[0];

  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the existing tag', async () => {
    await editArticlePage.assertTagIsVisible(article.tags[0]);
  });

  await test.step('Add the new tag', async () => {
    await editArticlePage.fillTagField(newTag);
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Reload the article page', async () => {
    await viewArticlePage.reloadArticlePage();
  });

  await test.step('Open the edit article form again', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the existing tag', async () => {
    await editArticlePage.assertTagIsVisible(article.tags[0]);
  });

  await test.step('Check the form has the new tag', async () => {
    await editArticlePage.assertTagIsVisible(newTag);
  });
});
