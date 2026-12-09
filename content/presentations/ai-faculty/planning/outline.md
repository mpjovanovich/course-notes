*Note that in presenter view a slide is either:

- h1 and children under it until h2
- h2 and all children until next h1 or h2

For this reason this presentation is not very heirarchical - it's mostly short h2 sections. h3s probably shouldn't even be used

# Talk title

Goals

Brief outline or something? very light intro

---

**BEGIN THEORY PART OF TALK**

# What is ML?

Supporting image

## Classic AI

No learning - rules are programmed

## ML

"Rules" are learned rather than programmed

# Neural Networks

## Biological Inspiration

## Artificial Neural Networks

**Training** vs **inference** - use character recognition example, as this is easy to visualize

## Training

## Pretraining vs Posttraining vs Fine-Tuning

Teach it knowledge, teach it manners / persona, optionally teach it specialist knowledge

- Brief note on RLHF; this is humans deciding which responses are "better", not the training data itself

## Training Data

I'm almost sure that there's a Google CoLab set up for this.

I think it's worth covering the general training process here, since it's more straightforward:

- A bunch of handwritten letters are the dataset, and it learns to recognize them.

## Generalization

End result is something that can generalize to input that it hasn't seen: I can write a letter; it's never seen my letter but it can probably figure out what it is. Tumor classification example: it's looking at new tumors and classifying based on old tumors. Put image up of this.

## Interpretability

TODO: Not sure if this goes here

What makes today's ML models so powerful and difficult to interpret is the sheer number of parameters (numbers) that affect the outcome. We can look at a linear regression model, which is machine learning, and see how much each feature is weighted (e.g. price of a house by square foot and number of bedrooms). These NNs have billions of parameters; while it's theoretically possible for us to work out the result by hand, it's intractible in practice. Their structure also makes it difficult to intuit how they obtain the results that they do, but there's some interpretability work going on that I'll reference in upcoming sections.

# LLMs

Definition here

## Parallel with previous examples

Tell what's being predicted based on what.

Tell what's the training data

- They are just like the character classifier, except what they're "classifying" is the predicted next word in a sequence of text. Training involves taking the corpus of text and using the input (all of the words preceding a certain word) to predict that next word

/* Outstanding issue to solve: "predict" reads more naturally to those outside of the ML community even if "classify" is more accurate. Which to use?

- token encodings
-

**END THEORY PART OF TALK**

---

**BEGIN PRACTICE PART OF TALK**

# Applying Large Language Models

... prompting

## Where does "randomness" of output come from?

This is where to do temperature demo using small Ivy hosted model.
